import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import AnnouncementForm from "./AnnouncementForm";
import { formatDateTime } from "../../utils/formatDate";

export default function AnnouncementCard({ announcement, isAdmin, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <Card className="border-brand-200 p-6 dark:border-brand-500/40 dark:bg-slate-900">
        <h3 className="mb-4 text-base font-bold text-slate-900 dark:text-slate-100">Edit announcement</h3>
        <AnnouncementForm
          initial={{ title: announcement.title, body: announcement.body }}
          submitLabel="Save changes"
          onSubmit={async (data) => {
            await onUpdate(announcement.id, data);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </Card>
    );
  }

  function handleDelete() {
    if (window.confirm("Delete this announcement? This cannot be undone.")) {
      onDelete(announcement.id);
    }
  }

  const authorName = announcement.author_name || "Admin";
  const initial = authorName.charAt(0).toUpperCase();
  const isEdited = announcement.updated_at && announcement.updated_at !== announcement.created_at;

  return (
    <Card className="group border-l-4 border-l-gold p-6 transition-shadow hover:shadow-md dark:border-slate-800 dark:border-l-amber-400 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3.5">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700 dark:bg-brand-500/20 dark:text-brand-300"
          >
            {initial}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-brand-700 dark:bg-brand-500/20 dark:text-brand-300">
                Announcement
              </span>
              {isEdited && (
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  Edited
                </span>
              )}
            </div>
            <h3 className="mt-1.5 break-words text-xl font-bold text-slate-900 [overflow-wrap:anywhere] dark:text-slate-100">
              {announcement.title}
            </h3>
          </div>
        </div>

        {isAdmin && (
          <div className="flex shrink-0 gap-2 sm:opacity-90 sm:transition-opacity sm:group-hover:opacity-100">
            <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
              Edit
            </Button>
            <Button variant="danger" size="sm" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        )}
      </div>

      <p className="mt-4 whitespace-pre-line break-words text-[15px] leading-relaxed text-slate-700 [overflow-wrap:anywhere] dark:text-slate-300">
        {announcement.body}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span>
          Posted by <strong className="font-semibold text-slate-700 dark:text-slate-200">{authorName}</strong>
        </span>
        <time dateTime={announcement.created_at}>{formatDateTime(announcement.created_at)}</time>
      </div>
    </Card>
  );
}
