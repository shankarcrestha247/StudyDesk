import { Link } from "react-router-dom";
import Card from "../ui/Card";
import Button from "../ui/Button";
import FavouriteButton from "./FavouriteButton";
import { assetUrl } from "../../utils/assetUrl";

export default function TopicCard({ topic, number, isAdmin, onToggleFavourite, onDelete }) {
  return (
    <Card className="min-w-0 flex h-full flex-col">
      {topic.cover_url && (
        <img
          src={assetUrl(topic.cover_url)}
          alt=""
          className="mb-4 aspect-video w-full rounded-xl object-cover"
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-sm font-extrabold text-brand-700">
          {number}
        </span>
        {!isAdmin && (
          <FavouriteButton active={topic.favourite} onToggle={() => onToggleFavourite(topic)} />
        )}
      </div>

      <h3 className="mt-4 min-w-0 text-xl font-bold text-slate-900">
        <Link
          to={`/learnings/${topic.id}`}
          className="break-words [overflow-wrap:anywhere] hover:text-brand-700 hover:underline"
        >
          {topic.title}
        </Link>
      </h3>
      <p className="mt-2 min-w-0 flex-1 break-words text-slate-600 [overflow-wrap:anywhere]">
        {topic.summary}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-sm text-slate-500">
          {topic.read_minutes} min read
          {topic.file_url && (
            <span className="rounded-md bg-red-50 px-1.5 py-0.5 text-xs font-bold text-red-700">PDF</span>
          )}
        </span>
        {isAdmin ? (
          <div className="flex gap-2">
            <Button as={Link} to={`/learnings/${topic.id}/edit`} variant="outline" size="sm">
              Edit
            </Button>
            <Button variant="danger" size="sm" onClick={() => onDelete(topic)}>
              Delete
            </Button>
          </div>
        ) : (
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              topic.completed ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-600"
            }`}
          >
            {topic.completed ? "Completed" : "Not started"}
          </span>
        )}
      </div>
    </Card>
  );
}
