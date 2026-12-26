import { Router } from "express";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
import { getStudents, updateStudentStatus } from "../controllers/adminStudentController.js";

const router = Router();

// Only admins can access here.
router.use(protect, restrictTo("admin"));

router.get("/", getStudents);
router.patch("/:id/status", updateStudentStatus);

export default router;
