import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import { useNotifications } from "../hooks/useNotifications";
import { formatDateTime } from "../utils/formatDate";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "announcement", label: "Announcements" },
  { key: "course", label: "Courses" },
];

function NotificationIcon({ type }) {
  if (type === "announcement") {
    return (
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 11v3a1 1 0 001 1h2l4 4V6L6 10H4a1 1 0 00-1 1z" />
          <path d="M15 9a4 4 0 010 6M18 6a8 8 0 010 12" />
        </svg>
      </span>
    );
  }
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 014 16.5z" />
        <path d="M4 16.5A2.5 2.5 0 016.5 14H20M8 7h8M8 10h8" />
      </svg>
    </span>
  );
}

export default function Notifications() {
  const navigate = useNavigate();
  const { notifications, unreadCount, loading, error, markAsRead, markAllAsRead, refresh } = useNotifications();
  const [filter, setFilter] = useState("all");

  const visible = useMemo(() => {
    if (filter === "unread") return notifications.filter((n) => !n.read);
    if (filter === "announcement") return notifications.filter((n) => n.type === "announcement");
    if (filter === "course") return notifications.filter((n) => n.type === "course");
    return notifications;
  }, [notifications, filter]);

  function handleOpen(notification) {
    markAsRead(notification.id);
    if (notification.to) navigate(notification.to);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">Notifications</h1>
            {unreadCount > 0 && (
              <span className="rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-bold text-white">
                {unreadCount} unread
              </span>
            )}
          </div>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Important announcements, new courses, and updates all in one place.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" onClick={refresh} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </Button>
          {unreadCount > 0 && (
            <Button type="button" size="sm" onClick={markAllAsRead}>
              Mark all read
            </Button>
          )}
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter notifications">
        {FILTERS.map((item) => {
          const active = filter === item.key;
          const count =
            item.key === "all"
              ? notifications.length
              : item.key === "unread"
                ? unreadCount
                : notifications.filter((n) => n.type === item.key).length;

          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.key)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                active
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-brand-500/60"
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                  active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <Alert>{error}</Alert>

      {loading && notifications.length === 0 ? (
        <Card className="p-8 text-center text-slate-600 dark:text-slate-400">
          Loading notifications...
        </Card>
      ) : visible.length === 0 ? (
        <EmptyState
          title={filter === "unread" ? "You're all caught up!" : "No notifications yet"}
          text={
            filter === "unread"
              ? "Every important update has been read."
              : "Important announcements and course updates will show up here."
          }
          action={
            filter !== "all" ? (
              <Button type="button" variant="outline" onClick={() => setFilter("all")}>
                Show all notifications
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {visible.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpen(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpen(item);
                }
              }}
              role="button"
              tabIndex={0}
              className={`group flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-5 text-left transition hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                item.read
                  ? "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70"
                  : "border-brand-200 bg-brand-50/40 shadow-sm dark:border-brand-500/40 dark:bg-brand-500/10"
              }`}
            >
              <NotificationIcon type={item.type} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                      item.type === "announcement"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300"
                        : "bg-brand-100 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300"
                    }`}
                  >
                    {item.type === "announcement" ? "Important" : "Course"}
                  </span>
                  {!item.read && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-brand-700 dark:text-brand-300">
                      <span className="h-2 w-2 rounded-full bg-brand-600" aria-hidden="true" />
                      New
                    </span>
                  )}
                </div>

                <h2 className="mt-1.5 break-words text-base font-bold text-slate-900 group-hover:text-brand-700 [overflow-wrap:anywhere] dark:text-slate-100 dark:group-hover:text-brand-300">
                  {item.title}
                </h2>
                <p className="mt-1 line-clamp-2 break-words text-sm text-slate-600 [overflow-wrap:anywhere] dark:text-slate-400">
                  {item.message}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span>{item.meta}</span>
                  <span>{formatDateTime(item.createdAt)}</span>
                </div>
              </div>

              {!item.read && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    markAsRead(item.id);
                  }}
                  title="Mark as read"
                  aria-label="Mark as read"
                  className="shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-100 dark:text-brand-300 dark:hover:bg-brand-500/20"
                >
                  Mark read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
