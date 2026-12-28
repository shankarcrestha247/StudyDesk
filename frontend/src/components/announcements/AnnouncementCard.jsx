import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import AnnouncementForm from "./AnnouncementForm";
import { formatDateTime } from "../../utils/formatDate";

export default function AnnouncementCard({ announcement, isAdmin, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <Card>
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

  return (
    <Card className="border-l-8 border-l-gold">   
     <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
        <div className="min-w-0">
          <span className="mb-2 inline-flex rounded-full border border-info/30 bg-brand-50 px-2.5 py-1 text-xs font-bold text-info">
            Admin announcement
          </span>
          <h3 className="text-xl font-bold text-slate-900">{announcement.title}</h3>
        </div>
        {isAdmin && (
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
              Edit
            </Button>
            <Button variant="danger" size="sm" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        )}
      </div>
      <p className="mt-3 max-w-[72ch] whitespace-pre-line break-words leading-relaxed text-slate-800">{announcement.body}</p>
      <p className="mt-4 text-sm text-slate-500">
        Posted by {announcement.author_name || "Admin"} on {formatDateTime(announcement.created_at)}
        {announcement.updated_at && announcement.updated_at !== announcement.created_at && " (edited)"}
      </p>
    </Card>
  );
}
