import { Link } from "react-router-dom";
import Card from "../ui/Card";
import Button from "../ui/Button";
import FavouriteButton from "./FavouriteButton";

export default function TopicCard({ topic, number, isAdmin, onToggleFavourite, onDelete }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-sm font-extrabold text-brand-700">
          {number}
        </span>
        {!isAdmin && (
          <FavouriteButton active={topic.favourite} onToggle={() => onToggleFavourite(topic)} />
        )}
      </div>

      <h3 className="mt-4 text-xl font-bold text-slate-900">
        <Link to={`/learnings/${topic.id}`} className="hover:text-brand-700 hover:underline">
          {topic.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-slate-600">{topic.summary}</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-slate-500">{topic.read_minutes} min read</span>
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