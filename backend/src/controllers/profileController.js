import bcrypt from "bcryptjs";
import fs from "node:fs/promises";
import { AppError } from "../utils/AppError.js";
import { validateProfile, validatePasswordChange } from "../utils/profileValidator.js";
import { isRealImage, removeUploadedFile } from "../utils/files.js";
import {
  findById,
  findAuthById,
  updateUserName,
  updateUserAvatar,
  updateUserPassword,
} from "../models/userModel.js";

export async function updateProfile(req, res) {
  const error = validateProfile(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const user = await updateUserName(req.userId, req.body.name.trim());
  res.json({ message: "Profile updated", user });
}

// UPLOAD profile picture 
export async function uploadProfilePicture(req, res) {
  if (!req.file) {
    throw new AppError("Choose an image to upload", 400);
  }
  if (!(await isRealImage(req.file.path))) {
    await fs.unlink(req.file.path).catch(() => {});
    throw new AppError("That file is not a valid image", 400);
  }
  const current = await findById(req.userId);
  const user = await updateUserAvatar(req.userId, `/uploads/avatars/${req.file.filename}`);
  await removeUploadedFile(current?.avatar_url); // delete the old file
  res.json({ message: "Profile picture updated", user });
}

// DELETE profile picture
export async function removeProfilePicture(req, res) {
  const current = await findById(req.userId);
  if (current?.role === "student") {
    throw new AppError("Students must keep a profile picture. Upload a new one to replace it.", 400);
  }
  const user = await updateUserAvatar(req.userId, null);
  await removeUploadedFile(current?.avatar_url);
  res.json({ message: "Profile picture removed", user });
}

// UPDATE password
export async function changePassword(req, res) {
  const error = validatePasswordChange(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const account = await findAuthById(req.userId);
  const matches = account
    ? await bcrypt.compare(req.body.currentPassword, account.password_hash)
    : false;
  if (!matches) {
    throw new AppError("Current password is incorrect", 400);
  }
  const passwordHash = await bcrypt.hash(req.body.newPassword, 10);
  await updateUserPassword(req.userId, passwordHash);
  res.json({ message: "Password changed" });
}