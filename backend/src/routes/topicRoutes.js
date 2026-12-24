import { Router } from "express";
import { protect, restrictTo, requireProfilePicture } from "../middleware/authMiddleware.js";
import { uploadCover, uploadMaterial } from "../middleware/upload.js";
import {
  getTopics,
  getTopic,
  createTopic,
  updateTopic,
  deleteTopic,
  topicMustExist,
  uploadTopicCover,
  removeTopicCover,
  uploadTopicMaterial,
  removeTopicMaterial,
  completeTopic,
  uncompleteTopic,
  favouriteTopic,
  unfavouriteTopic,
} from "../controllers/topicController.js";

const router = Router();

// Everyone below must be logged in.
router.use(protect, requireProfilePicture);

// Any logged-in user can read.
router.get("/", getTopics);
router.get("/:id", getTopic);

// Only admins can create, update or delete topics.
router.post("/", restrictTo("admin"), createTopic);
router.put("/:id", restrictTo("admin"), updateTopic);
router.delete("/:id", restrictTo("admin"), deleteTopic);

// Only admins can add or remove topic's cover image and PDF.
router.post("/:id/cover", restrictTo("admin"), topicMustExist, uploadCover, uploadTopicCover);
router.delete("/:id/cover", restrictTo("admin"), topicMustExist, removeTopicCover);
router.post("/:id/material", restrictTo("admin"), topicMustExist, uploadMaterial, uploadTopicMaterial);
router.delete("/:id/material", restrictTo("admin"), topicMustExist, removeTopicMaterial);

// Only students have progress and favourites.
router.post("/:id/complete", restrictTo("student"), completeTopic);
router.delete("/:id/complete", restrictTo("student"), uncompleteTopic);
router.post("/:id/favourite", restrictTo("student"), favouriteTopic);
router.delete("/:id/favourite", restrictTo("student"), unfavouriteTopic);

export default router;