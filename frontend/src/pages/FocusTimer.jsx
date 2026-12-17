import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

// Static preview. The working Pomodoro timer is added in a later sprint.
export default function FocusTimer() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">Focus Timer</h1>
      <p className="mt-2 text-slate-600">Work in 25-minute sessions with short breaks.</p>

      <Card className="mt-8 flex flex-col items-center py-10 sm:py-12">
        <div className="grid h-52 w-52 place-items-center rounded-full border-[10px] border-brand-100 bg-brand-50">
          <span className="text-5xl font-extrabold text-slate-900">25:00</span>
        </div>
        <div className="mt-8 flex gap-3">
          <Button disabled>Start</Button>
          <Button variant="outline" disabled>
            Reset
          </Button>
        </div>
        <p className="mt-6 text-sm text-slate-500">The working timer is coming in a later sprint.</p>
      </Card>
    </div>
  );
}
