import { useEffect, useState } from "react";
import Button from "../components/ui/Button";

const DEFAULT_SETTINGS = {
  focus: 25,
  shortBreak: 5,
  longBreak: 20,
  longBreakAfter: 2,
  breaksEnabled: true,
};
const LIMITS = {
  focus: [1, 25],
  shortBreak: [1, 15],
  longBreak: [1, 60],
  longBreakAfter: [2, 8],
};
const RING_LENGTH = 691.15;

function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function Icon({ name, className = "h-5 w-5" }) {
  const common = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (name === "settings") return <svg {...common}><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h8M16 18h4" /><circle cx="16" cy="6" r="2" /><circle cx="8" cy="12" r="2" /><circle cx="14" cy="18" r="2" /></svg>;
  if (name === "play") return <svg {...common} fill="currentColor" stroke="none"><path d="M7 4.8c0-.8.9-1.3 1.6-.9l10 7.2a1.1 1.1 0 0 1 0 1.8l-10 7.2c-.7.5-1.6-.1-1.6-.9z" /></svg>;
  if (name === "pause") return <svg {...common} fill="currentColor" stroke="none"><rect x="6" y="4.5" width="4.5" height="15" rx="1" /><rect x="13.5" y="4.5" width="4.5" height="15" rx="1" /></svg>;
  if (name === "skip") return <svg {...common}><path d="M7 8.5A6.5 6.5 0 0 1 18 7l1.5 1.5M19.5 5v3.5H16M17 15.5A6.5 6.5 0 0 1 6 17l-1.5-1.5M4.5 19v-3.5H8" /></svg>;
  if (name === "close") return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  if (name === "minus") return <svg {...common}><path d="M5 12h14" /></svg>;
  return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>;
}

function DurationControl({ id, label, value, unit, disabled, onChange }) {
  const [minimum, maximum] = LIMITS[id];
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-slate-700">{label}</label>
      <div className="flex h-14 items-center justify-between rounded-xl border border-slate-200 bg-white p-1.5">
        <button type="button" aria-label={`Decrease ${label.toLowerCase()}`} disabled={disabled || value <= minimum} onClick={() => onChange(value - 1)} className="grid h-10 w-10 place-items-center rounded-lg bg-sky-50 text-sky-600 hover:bg-sky-100 disabled:opacity-40"><Icon name="minus" /></button>
        <span className="flex items-baseline gap-1">
          <input id={id} type="number" min={minimum} max={maximum} value={value} disabled={disabled} onChange={(event) => onChange(Math.min(maximum, Math.max(minimum, Number(event.target.value) || minimum)))} className="w-12 bg-transparent text-center text-lg font-semibold tabular-nums text-slate-800 outline-none disabled:opacity-60" />
          <span className="text-sm text-slate-400">{unit}</span>
        </span>
        <button type="button" aria-label={`Increase ${label.toLowerCase()}`} disabled={disabled || value >= maximum} onClick={() => onChange(value + 1)} className="grid h-10 w-10 place-items-center rounded-lg bg-sky-50 text-sky-600 hover:bg-sky-100 disabled:opacity-40"><Icon name="plus" /></button>
      </div>
      <p className="mt-1 text-xs text-slate-400">{minimum}–{maximum} {unit}</p>
    </div>
  );
}

export default function FocusTimer() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [draft, setDraft] = useState(DEFAULT_SETTINGS);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [phase, setPhase] = useState("focus");
  const [session, setSession] = useState(1);
  const [remaining, setRemaining] = useState(DEFAULT_SETTINGS.focus * 60);
  const [running, setRunning] = useState(false);

  const duration = (phase === "shortBreak" ? settings.shortBreak : phase === "longBreak" ? settings.longBreak : settings.focus) * 60;
  const progress = duration ? Math.min(1, (duration - remaining) / duration) : 0;
  const isBreak = phase === "shortBreak" || phase === "longBreak";
  const phaseLabel = phase === "shortBreak" ? "SHORT BREAK" : phase === "longBreak" ? "LONG BREAK" : "FOCUS";

  useEffect(() => {
    if (!running) return undefined;
    const timeout = window.setTimeout(() => {
      if (remaining > 1) {
        setRemaining((seconds) => seconds - 1);
        return;
      }
      setRunning(false);
      if (phase === "focus" && settings.breaksEnabled) {
        const nextPhase = session % settings.longBreakAfter === 0 ? "longBreak" : "shortBreak";
        setPhase(nextPhase);
        setRemaining((nextPhase === "longBreak" ? settings.longBreak : settings.shortBreak) * 60);
      } else if (isBreak) {
        const nextSession = session >= settings.longBreakAfter ? 1 : session + 1;
        setSession(nextSession);
        setPhase("focus");
        setRemaining(settings.focus * 60);
      } else {
        setPhase("complete");
        setRemaining(0);
      }
    }, 1000);
    return () => window.clearTimeout(timeout);
  }, [isBreak, phase, remaining, running, session, settings]);

  useEffect(() => {
    if (!settingsOpen) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") setSettingsOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [settingsOpen]);

  function editSetting(key, value) {
    const [minimum, maximum] = LIMITS[key];
    setDraft((current) => ({ ...current, [key]: Math.min(maximum, Math.max(minimum, value)) }));
  }

  function openSettings() {
    setDraft(settings);
    setSettingsOpen(true);
  }

  function saveSettings() {
    setSettings(draft);
    setSettingsOpen(false);
    setRunning(false);
    setPhase("focus");
    setRemaining(draft.focus * 60);
    setSession(1);
  }

  function resetSession() {
    setRunning(false);
    setPhase("focus");
    setRemaining(settings.focus * 60);
  }

  function skipBreak() {
    if (!isBreak) return;
    const nextSession = session >= settings.longBreakAfter ? 1 : session + 1;
    setSession(nextSession);
    setPhase("focus");
    setRemaining(settings.focus * 60);
    setRunning(false);
  }

  function startOrPause() {
    if (phase === "complete") {
      setPhase("focus");
      setRemaining(settings.focus * 60);
      setSession((current) => current >= settings.longBreakAfter ? 1 : current + 1);
      setRunning(true);
      return;
    }
    setRunning((current) => !current);
  }

  const statusText = phase === "complete" ? "Session complete. Take a moment to celebrate your progress."
    : phase === "longBreak" ? "A longer reset before your next focus session."
      : phase === "shortBreak" ? "Stretch, get some water, and rest your eyes."
        : running ? "You’re in focus mode. Keep going."
          : "Ready when you are. Make this time yours.";

  return (
    <div className="-mx-4 -my-6 flex min-h-[calc(100vh-68px)] flex-col items-center justify-center bg-[#f3f7fc] px-4 py-10 sm:-mx-6 sm:px-6 md:-my-8 lg:-mx-10 lg:px-10">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">StudyDesk focus</p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-900">Focus Timer</h1>
      <p className="mt-2 text-center text-sm text-slate-500">One calm session at a time.</p>

      <div className="mt-8 flex flex-col items-center">
        <div className="relative grid h-[250px] w-[250px] place-items-center sm:h-[280px] sm:w-[280px]">
          <svg viewBox="0 0 250 250" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <defs><linearGradient id="focus-ring" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#168bea" /><stop offset="100%" stopColor="#73bdf4" /></linearGradient></defs>
            <circle cx="125" cy="125" r="110" fill="none" stroke="#e5edf5" strokeWidth="17" />
            <circle cx="125" cy="125" r="110" fill="none" stroke="url(#focus-ring)" strokeWidth="17" strokeLinecap="round" strokeDasharray={RING_LENGTH} strokeDashoffset={RING_LENGTH * progress} className="transition-[stroke-dashoffset] duration-500" />
            <circle cx="125" cy="15" r="9" fill="white" stroke="#e8f0f8" strokeWidth="2" transform={`rotate(${progress * 360} 125 125)`} />
          </svg>
          <div className="relative z-10 flex h-[calc(100%-34px)] w-[calc(100%-34px)] flex-col items-center justify-center rounded-full bg-white shadow-[0_4px_20px_rgba(33,71,112,0.06)]">
            <span className="text-xs font-semibold tracking-[0.16em] text-slate-500">{phaseLabel}</span>
            <span role="timer" aria-label={`${phaseLabel.toLowerCase()}, ${formatTime(remaining)} remaining`} className="mt-2 text-5xl font-bold tabular-nums tracking-tight text-sky-500 sm:text-[52px]">{formatTime(remaining)}</span>
            <span className="mt-2 text-xs text-slate-400">Session {session} of {settings.longBreakAfter}</span>
          </div>
        </div>

        <div className="mt-2 flex h-4 items-center gap-1.5" aria-label={`Session ${session} of ${settings.longBreakAfter}`}>
          {Array.from({ length: settings.longBreakAfter }, (_, index) => (
            <span key={index} className={`h-1.5 rounded-full transition-all ${index + 1 === session ? "w-5 bg-sky-500" : "w-1.5 bg-slate-300"}`} />
          ))}
        </div>

        <p className="mt-4 min-h-5 text-center text-sm text-slate-500" aria-live="polite">{statusText}</p>

        <div className="mt-5 flex items-center gap-3 sm:gap-4">
          <button type="button" onClick={openSettings} aria-label="Edit timer settings" title="Timer settings" className="grid h-12 w-12 place-items-center rounded-full bg-white text-sky-500 shadow-[0_5px_20px_rgba(36,77,119,0.08)] transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"><Icon name="settings" /></button>
          <button type="button" onClick={startOrPause} aria-label={running ? "Pause timer" : phase === "complete" ? "Start next session" : "Start timer"} title={running ? "Pause" : "Start"} className="grid h-16 w-16 place-items-center rounded-full bg-sky-500 text-white shadow-[0_8px_24px_rgba(36,145,231,0.28)] transition hover:-translate-y-0.5 hover:bg-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-4"><Icon name={running ? "pause" : "play"} className="h-6 w-6" /></button>
          {isBreak ? (
            <button type="button" onClick={skipBreak} aria-label="Skip break and start next focus session" title="Skip break" className="grid h-12 w-12 place-items-center rounded-full bg-white text-sky-500 shadow-[0_5px_20px_rgba(36,77,119,0.08)] transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"><Icon name="skip" /></button>
          ) : (
            <button type="button" onClick={resetSession} aria-label="Reset timer" title="Reset timer" className="grid h-12 w-12 place-items-center rounded-full bg-white text-sky-500 shadow-[0_5px_20px_rgba(36,77,119,0.08)] transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"><Icon name="skip" /></button>
          )}
        </div>
        {isBreak && <button type="button" onClick={skipBreak} className="mt-4 rounded-lg px-3 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">Skip break</button>}
      </div>

      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/35 p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setSettingsOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="timer-settings-title" className="my-auto w-full max-w-[650px] rounded-[24px] border border-slate-200 bg-white p-5 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-600"><Icon name="settings" /></span>
                <div>
                  <h2 id="timer-settings-title" className="text-xl font-bold text-slate-800">Pomodoro settings</h2>
                  <p className="mt-1 text-sm text-slate-500">Set your focus and break lengths.</p>
                </div>
              </div>
              <button type="button" aria-label="Close settings" onClick={() => setSettingsOpen(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"><Icon name="close" /></button>
            </div>

            <h3 className="mb-4 mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Durations</h3>
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <DurationControl id="focus" label="Focus time" unit="min" value={draft.focus} onChange={(value) => editSetting("focus", value)} />
              <DurationControl id="shortBreak" label="Short break" unit="min" value={draft.shortBreak} onChange={(value) => editSetting("shortBreak", value)} disabled={!draft.breaksEnabled} />
              <DurationControl id="longBreak" label="Long break" unit="min" value={draft.longBreak} onChange={(value) => editSetting("longBreak", value)} disabled={!draft.breaksEnabled} />
              <DurationControl id="longBreakAfter" label="Long break after" unit="sessions" value={draft.longBreakAfter} onChange={(value) => editSetting("longBreakAfter", value)} disabled={!draft.breaksEnabled} />
            </div>

            <label className="mt-6 flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 px-4 py-3.5 hover:bg-slate-50">
              <span className="block text-sm font-semibold text-slate-700">Enable breaks</span>
              <input type="checkbox" checked={draft.breaksEnabled} onChange={(event) => setDraft((current) => ({ ...current, breaksEnabled: event.target.checked }))} className="h-5 w-5 shrink-0 accent-sky-500" />
            </label>

            <div className="mt-7 flex justify-end gap-3 border-t border-slate-100 pt-5">
              <Button variant="outline" onClick={() => setSettingsOpen(false)}>Cancel</Button>
              <Button className="bg-sky-500 hover:bg-sky-600" onClick={saveSettings}>Save settings</Button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
