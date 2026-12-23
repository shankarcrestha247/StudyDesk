import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/upload.js";
import {
  updateProfile,
  uploadProfilePicture,
  removeProfilePicture,
  changePassword,
} from "../controllers/profileController.js";

const router = Router();

// Every profile route needs a logged-in user (student or admin).
router.use(protect);

router.put("/", updateProfile);
router.put("/password", changePassword);
router.post("/avatar", uploadAvatar, uploadProfilePicture);
router.delete("/avatar", removeProfilePicture);

export default router;