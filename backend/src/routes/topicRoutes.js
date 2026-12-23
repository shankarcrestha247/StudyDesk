import { Router } from "express";
import { protect, restrictTo, requireProfilePicture } from "../middleware/authMiddleware.js";
import {
  getTopics,
  getTopic,
  createTopic,
  updateTopic,
  deleteTopic,
  completeTopic,
  uncompleteTopic,
  favouriteTopic,
  unfavouriteTopic,
} from "../controllers/topicController.js";

const router = Router();

// Everyone below must be logged in (and students need a profile picture).
router.use(protect, requireProfilePicture);

// Any logged-in user can read.
router.get("/", getTopics);
router.get("/:id", getTopic);

// Only admins can create, update or delete topics.
router.post("/", restrictTo("admin"), createTopic);
router.put("/:id", restrictTo("admin"), updateTopic);
router.delete("/:id", restrictTo("admin"), deleteTopic);

// Only students have progress and favourites.
router.post("/:id/complete", restrictTo("student"), completeTopic);
router.delete("/:id/complete", restrictTo("student"), uncompleteTopic);
router.post("/:id/favourite", restrictTo("student"), favouriteTopic);
router.delete("/:id/favourite", restrictTo("student"), unfavouriteTopic);

export default router;