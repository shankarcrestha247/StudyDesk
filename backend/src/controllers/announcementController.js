import { AppError } from "../utils/AppError.js";
import { validateAnnouncement } from "../utils/announcementValidator.js";
import {
  findAllAnnouncements,
  insertAnnouncement,
  updateAnnouncementById,
  deleteAnnouncementById,
} from "../models/announcementModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid announcement id", 400);
  }
  return id;
}

// READ - any logged-in user
export async function getAnnouncements(req, res) {
  const announcements = await findAllAnnouncements();
  res.json({ announcements });
}

// CREATE - admin only
export async function createAnnouncement(req, res) {
  const error = validateAnnouncement(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const announcement = await insertAnnouncement(
    req.body.title.trim(),
    req.body.body.trim(),
    req.user.id,
  );
  res.status(201).json({ message: "Announcement posted", announcement });
}

// UPDATE - admin only
export async function updateAnnouncement(req, res) {
  const id = parseId(req.params.id);
  const error = validateAnnouncement(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const announcement = await updateAnnouncementById(
    id,
    req.body.title.trim(),
    req.body.body.trim(),
  );
  if (!announcement) {
    throw new AppError("Announcement not found", 404);
  }
  res.json({ message: "Announcement updated", announcement });
}

// DELETE - admin only
export async function deleteAnnouncement(req, res) {
  const id = parseId(req.params.id);
  const deleted = await deleteAnnouncementById(id);
  if (!deleted) {
    throw new AppError("Announcement not found", 404);
  }
  res.json({ message: "Announcement deleted" });
}