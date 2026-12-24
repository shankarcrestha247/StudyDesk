import multer from "multer";
import fs from "node:fs";
import { AppError } from "../utils/AppError.js";
import { AVATAR_DIR, COVER_DIR, MATERIAL_DIR } from "../utils/files.js";

// The file extension comes from the type, never from the name the user sent.
const IMAGE_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};
const PDF_TYPES = { "application/pdf": ".pdf" };

// Builds an upload middleware for ONE file field.
function createUploader({ field, dir, types, maxBytes, typeMessage, sizeMessage, namePrefix }) {
  const storage = multer.diskStorage({
    destination(req, file, cb) {
      fs.mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename(req, file, cb) {
      cb(null, `${namePrefix(req)}-${Date.now()}${types[file.mimetype]}`);
    },
  });

  const upload = multer({
    storage,
    limits: { fileSize: maxBytes, files: 1 },
    fileFilter(req, file, cb) {
      if (!types[file.mimetype]) return cb(new AppError(typeMessage, 400));
      cb(null, true);
    },
  });

  return function uploadMiddleware(req, res, next) {
    upload.single(field)(req, res, (error) => {
      if (error instanceof multer.MulterError) {
        const message = error.code === "LIMIT_FILE_SIZE" ? sizeMessage : "Upload failed";
        return next(new AppError(message, 400));
      }
      next(error);
    });
  };
}

// Profile picture: field "avatar", images up to 2 MB
export const uploadAvatar = createUploader({
  field: "avatar",
  dir: AVATAR_DIR,
  types: IMAGE_TYPES,
  maxBytes: 2 * 1024 * 1024,
  typeMessage: "Only JPG, PNG or WebP images are allowed",
  sizeMessage: "Image must be 2 MB or smaller",
  namePrefix: (req) => `user-${req.userId}`,
});

// Topic cover image: field "cover", images up to 2 MB
export const uploadCover = createUploader({
  field: "cover",
  dir: COVER_DIR,
  types: IMAGE_TYPES,
  maxBytes: 2 * 1024 * 1024,
  typeMessage: "Only JPG, PNG or WebP images are allowed",
  sizeMessage: "Image must be 2 MB or smaller",
  namePrefix: (req) => `topic-${req.params.id}`,
});

// Topic study material: field "material", PDF files up to 10 MB
export const uploadMaterial = createUploader({
  field: "material",
  dir: MATERIAL_DIR,
  types: PDF_TYPES,
  maxBytes: 10 * 1024 * 1024,
  typeMessage: "Only PDF files are allowed",
  sizeMessage: "PDF must be 10 MB or smaller",
  namePrefix: (req) => `topic-${req.params.id}`,
});