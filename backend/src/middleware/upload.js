import multer from "multer";
import fs from "node:fs";
import { AppError } from "../utils/AppError.js";
import { AVATAR_DIR } from "../utils/files.js";

// The file extension 
const ALLOWED_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const storage = multer.diskStorage({
  destination(req, file, cb) {
    fs.mkdirSync(AVATAR_DIR, { recursive: true });
    cb(null, AVATAR_DIR);
  },
  filename(req, file, cb) {
    cb(null, `user-${req.userId}-${Date.now()}${ALLOWED_TYPES[file.mimetype]}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024, files: 1 }, // 2 MB
  fileFilter(req, file, cb) {
    if (!ALLOWED_TYPES[file.mimetype]) {
      return cb(new AppError("Only JPG, PNG or WebP images are allowed", 400));
    }
    cb(null, true);
  },
});

export function uploadAvatar(req, res, next) {
  upload.single("avatar")(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      const message =
        error.code === "LIMIT_FILE_SIZE" ? "Image must be 2 MB or smaller" : "Upload failed";
      return next(new AppError(message, 400));
    }
    next(error);
  });
}