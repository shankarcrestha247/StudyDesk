import fs from "node:fs/promises";
import { AppError } from "../utils/AppError.js";
import { validateTopic } from "../utils/topicValidator.js";
import { isRealImage, isRealPdf, removeUploadedFile, cleanFileName } from "../utils/files.js";
import {
  findAllTopics,
  findTopicById,
  insertTopic,
  updateTopicById,
  deleteTopicById,
  setTopicCover,
  setTopicMaterial,
  countProgress,
  markCompleted,
  unmarkCompleted,
  addFavourite,
  removeFavourite,
} from "../models/topicModel.js";
import { findCourse } from "../models/courseModel.js";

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
  const courseId = Number(req.body.course_id);
  if (!Number.isInteger(courseId) || courseId < 1 || !(await findCourse(courseId, req.user.id))) {
    throw new AppError("Choose a valid course for this lesson", 400);
  }
  const topic = await insertTopic(title.trim(), summary.trim(), content.trim(), req.user.id, courseId);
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

// DELETE - admin only (progress, favourites and the topic's files are removed too)
export async function deleteTopic(req, res) {
  const topic = await requireTopic(parseId(req.params.id), req.user.id);
  await deleteTopicById(topic.id);
  await removeUploadedFile(topic.cover_url);
  await removeUploadedFile(topic.file_url);
  res.json({ message: "Topic deleted" });
}


// Runs BEFORE an upload, so no file is saved for a topic that does not exist.
export async function topicMustExist(req, res, next) {
  req.topic = await requireTopic(parseId(req.params.id), req.user.id);
  next();
}

// Deletes an uploaded file that failed our checks, then answers 400.
async function rejectUpload(file, message) {
  await fs.unlink(file.path).catch(() => {});
  throw new AppError(message, 400);
}

export async function uploadTopicCover(req, res) {
  if (!req.file) {
    throw new AppError("Choose an image to upload", 400);
  }
  if (!(await isRealImage(req.file.path))) {
    await rejectUpload(req.file, "That file is not a valid image");
  }
  await setTopicCover(req.topic.id, `/uploads/covers/${req.file.filename}`);
  await removeUploadedFile(req.topic.cover_url); // delete the old cover
  const topic = await findTopicById(req.topic.id, req.user.id);
  res.json({ message: "Cover image updated", topic });
}

export async function removeTopicCover(req, res) {
  await setTopicCover(req.topic.id, null);
  await removeUploadedFile(req.topic.cover_url);
  const topic = await findTopicById(req.topic.id, req.user.id);
  res.json({ message: "Cover image removed", topic });
}

export async function uploadTopicMaterial(req, res) {
  if (!req.file) {
    throw new AppError("Choose a PDF file to upload", 400);
  }
  if (!(await isRealPdf(req.file.path))) {
    await rejectUpload(req.file, "That file is not a valid PDF");
  }
  await setTopicMaterial(
    req.topic.id,
    `/uploads/materials/${req.file.filename}`,
    cleanFileName(req.file.originalname),
  );
  await removeUploadedFile(req.topic.file_url); 
  const topic = await findTopicById(req.topic.id, req.user.id);
  res.json({ message: "Study material updated", topic });
}

export async function removeTopicMaterial(req, res) {
  await setTopicMaterial(req.topic.id, null, null);
  await removeUploadedFile(req.topic.file_url);
  const topic = await findTopicById(req.topic.id, req.user.id);
  res.json({ message: "Study material removed", topic });
}

// PROGRESS : students mark a topic as completed / not completed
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

// FAVOURITES: save / unsave a topic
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
