import { Link } from "react-router-dom";
import Card from "../ui/Card";
import Button from "../ui/Button";
import FavouriteButton from "./FavouriteButton";
import TopicCover from "./TopicCover";

export default function TopicCard({ topic, number, isAdmin, onToggleFavourite, onDelete }) {
  return (
    <Card className="flex h-full min-h-[21.5rem] min-w-0 flex-col p-4 sm:p-5">
      <TopicCover topic={topic} number={number} />

      <div className="mt-4 flex min-h-12 min-w-0 items-start gap-3">
        <h3 className="min-w-0 flex-1 line-clamp-2 break-words text-xl font-bold leading-snug text-slate-900 [overflow-wrap:anywhere]">
          <Link to={`/learnings/${topic.id}`} className="hover:text-brand-700 hover:underline">
            {topic.title}
          </Link>
        </h3>
        {!isAdmin && (
          <FavouriteButton active={topic.favourite} onToggle={() => onToggleFavourite(topic)} />
        )}
      </div>
      <p className="mt-2 line-clamp-3 min-w-0 break-words text-slate-600 [overflow-wrap:anywhere]">{topic.summary}</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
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
