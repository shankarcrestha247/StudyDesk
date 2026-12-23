import { AppError } from "../utils/AppError.js";
import { validateTopic } from "../utils/topicValidator.js";
import {
  findAllTopics,
  findTopicById,
  insertTopic,
  updateTopicById,
  deleteTopicById,
  countProgress,
  markCompleted,
  unmarkCompleted,
  addFavourite,
  removeFavourite,
} from "../models/topicModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid topic id", 400);
  }
  return id;
}

// Makes sure the topic exists, or answers 404.
async function requireTopic(id, userId) {
  const topic = await findTopicById(id, userId);
  if (!topic) {
    throw new AppError("Topic not found", 404);
  }
  return topic;
}

async function getProgress(userId) {
  const { completed, total } = await countProgress(userId);
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percent };
}

// READ all topics + this person's progress
export async function getTopics(req, res) {
  const topics = await findAllTopics(req.user.id);
  const progress = await getProgress(req.user.id);
  res.json({ topics, progress });
}

// READ one topic (with the full content)
export async function getTopic(req, res) {
  const topic = await requireTopic(parseId(req.params.id), req.user.id);
  res.json({ topic });
}

// CREATE - admin only
export async function createTopic(req, res) {
  const error = validateTopic(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { title, summary, content } = req.body;
  const topic = await insertTopic(title.trim(), summary.trim(), content.trim(), req.user.id);
  res.status(201).json({ message: "Topic created", topic });
}

// UPDATE - admin only
export async function updateTopic(req, res) {
  const id = parseId(req.params.id);
  const error = validateTopic(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { title, summary, content } = req.body;
  const topic = await updateTopicById(id, title.trim(), summary.trim(), content.trim(), req.user.id);
  if (!topic) {
    throw new AppError("Topic not found", 404);
  }
  res.json({ message: "Topic updated", topic });
}

// DELETE - admin only (progress and favourites of that topic are removed too)
export async function deleteTopic(req, res) {
  const deleted = await deleteTopicById(parseId(req.params.id));
  if (!deleted) {
    throw new AppError("Topic not found", 404);
  }
  res.json({ message: "Topic deleted" });
}

// PROGRESS - students mark a topic as completed / not completed
export async function completeTopic(req, res) {
  const id = parseId(req.params.id);
  await requireTopic(id, req.user.id);
  await markCompleted(req.user.id, id);
  res.json({ message: "Topic marked as completed", progress: await getProgress(req.user.id) });
}

export async function uncompleteTopic(req, res) {
  const id = parseId(req.params.id);
  await requireTopic(id, req.user.id);
  await unmarkCompleted(req.user.id, id);
  res.json({ message: "Topic marked as not completed", progress: await getProgress(req.user.id) });
}

// FAVOURITES - students save / unsave a topic
export async function favouriteTopic(req, res) {
  const id = parseId(req.params.id);
  await requireTopic(id, req.user.id);
  await addFavourite(req.user.id, id);
  res.json({ message: "Added to favourites" });
}

export async function unfavouriteTopic(req, res) {
  const id = parseId(req.params.id);
  await requireTopic(id, req.user.id);
  await removeFavourite(req.user.id, id);
  res.json({ message: "Removed from favourites" });
}