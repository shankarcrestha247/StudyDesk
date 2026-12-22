import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { UPLOAD_ROOT } from "../config/uploads.js";
import { AppError } from "../utils/AppError.js";

function makeUploader({ folder, allowed, maxSizeMb, field }) {
  const dir = path.join(UPLOAD_ROOT, folder);
  fs.mkdirSync(dir, { recursive: true });

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, dir),
    filename: (req, file, cb) => {
      const random = crypto.randomBytes(8).toString("hex");
      cb(null, `${Date.now()}-${random}${allowed[file.mimetype]}`);
    },
  });

  const uploader = multer({
    storage,
    limits: { fileSize: maxSizeMb * 1024 * 1024, files: 1 },
    fileFilter: (req, file, cb) => {
      if (!allowed[file.mimetype]) {
        return cb(new AppError("This file type is not allowed", 400));
      }
      cb(null, true);
    },
  }).single(field);

  // Turn multer's own errors into  AppError 
  return (req, res, next) => {
    uploader(req, res, (err) => {
      if (!err) return next();
      if (err instanceof multer.MulterError) {
        const message =
          err.code === "LIMIT_FILE_SIZE"
            ? `File is too large (maximum ${maxSizeMb} MB)`
            : "Upload failed";
        return next(new AppError(message, 400));
      }
      next(err);
    });
  };
}

// Profile pictures: images only, up to 2 MB
export const uploadAvatar = makeUploader({
  folder: "avatars",
  field: "avatar",
  maxSizeMb: 2,
  allowed: {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
  },
});