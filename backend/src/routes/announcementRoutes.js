import { Router } from "express";
import { protect, restrictTo, requireProfilePicture } from "../middleware/authMiddleware.js";
import {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../controllers/announcementController.js";
const router = Router();

// Everyone below must be logged in.
router.use(protect, requireProfilePicture);

// Any logged-in user can read.
router.get("/", getAnnouncements);

// Only admins can create, update or delete.
router.post("/", restrictTo("admin"), createAnnouncement);
router.put("/:id", restrictTo("admin"), updateAnnouncement);
router.delete("/:id", restrictTo("admin"), deleteAnnouncement);

export default router;