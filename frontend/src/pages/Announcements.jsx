import { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import AnnouncementForm from "../components/announcements/AnnouncementForm";
import AnnouncementCard from "../components/announcements/AnnouncementCard";
import { useAuth } from "../hooks/useAuth";
import {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../api/announcements";
import EmptyState from "../components/ui/EmptyState";
export default function Announcements() {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";

  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // READ
  useEffect(() => {
    getAnnouncements()
      .then((data) => setAnnouncements(data.announcements))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // CREATE
  async function handleCreate(data) {
    const result = await createAnnouncement(data);
    setAnnouncements((current) => [result.announcement, ...current]);
  }

  // UPDATE
  async function handleUpdate(id, data) {
    const result = await updateAnnouncement(id, data);
    setAnnouncements((current) => current.map((a) => (a.id === id ? result.announcement : a)));
  }

  // DELETE
  async function handleDelete(id) {
    setError("");
    try {
      await deleteAnnouncement(id);
      setAnnouncements((current) => current.filter((a) => a.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">Announcements</h1>
      <p className="mt-2 max-w-[72ch] leading-relaxed text-slate-600">
        {isAdmin
          ? "Post updates for users. Only admins can add, edit, or delete announcements."
          : "The latest updates from your admins."}
      </p>

      {isAdmin && (
        <Card className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Post a new announcement</h2>
          <AnnouncementForm submitLabel="Post announcement" onSubmit={handleCreate} />
        </Card>
      )}

      <div className="mt-8 flex max-w-[72ch] flex-col gap-4">
        <Alert>{error}</Alert>
        {loading && <p className="text-slate-600">Loading announcements...</p>}
        {!loading && !error && announcements.length === 0 && (
          <EmptyState
            title="No announcements yet"
            text={isAdmin ? "Post the first one using the form above." : "New announcements will appear here."}
          />        
          )}
        {announcements.map((announcement) => (
          <AnnouncementCard
            key={announcement.id}
            announcement={announcement}
            isAdmin={isAdmin}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
