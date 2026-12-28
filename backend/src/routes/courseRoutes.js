import { Router } from "express";
import { protect, requireProfilePicture, restrictTo } from "../middleware/authMiddleware.js";
import { createCourse, editCourse, enrollCourse, favouriteCourse, getCourse, getCourses, removeCourse, unfavouriteCourse, unenrollCourse } from "../controllers/courseController.js";

const router = Router();
router.use(protect, requireProfilePicture);
router.get("/", getCourses);
router.post("/", restrictTo("admin"), createCourse);
router.get("/:id", getCourse);
router.put("/:id", restrictTo("admin"), editCourse);
router.delete("/:id", restrictTo("admin"), removeCourse);
router.post("/:id/enroll", restrictTo("student"), enrollCourse);
router.delete("/:id/enroll", restrictTo("student"), unenrollCourse);
router.post("/:id/favourite", restrictTo("student"), favouriteCourse);
router.delete("/:id/favourite", restrictTo("student"), unfavouriteCourse);

export default router;
