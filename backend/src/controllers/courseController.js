import { AppError } from "../utils/AppError.js";
import { addCourseFavourite, courseExists, deleteCourse, enroll, findCourse, insertCourse, isEnrolled, listCourses, removeCourseFavourite, unenroll, updateCourse } from "../models/courseModel.js";

function idFrom(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw new AppError("Invalid course id", 400);
  return id;
}

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function courseInput(body) {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  const level = typeof body.level === "string" ? body.level.trim() : "";
  const rawVideoUrl = typeof body.video_url === "string" ? body.video_url.trim() : "";

  if (title.length < 3 || title.length > 150) throw new AppError("Course title must be 3 to 150 characters", 400);
  if (description.length > 500) throw new AppError("Description must be 500 characters or fewer", 400);
  if (!["Beginner", "Intermediate", "Advanced"].includes(level)) {
    throw new AppError("Choose Beginner, Intermediate, or Advanced", 400);
  }

  let videoUrl = null;
  if (rawVideoUrl) {
    if (rawVideoUrl.length > 500 || !isValidHttpUrl(rawVideoUrl)) {
      throw new AppError("Video URL must be a valid http:// or https:// link", 400);
    }
    videoUrl = rawVideoUrl;
  }

  let resources = [];
  if (body.resources !== undefined) {
    if (!Array.isArray(body.resources)) {
      throw new AppError("Resources must be a list of links", 400);
    }
    if (body.resources.length > 10) {
      throw new AppError("You can add up to 10 resource links per course", 400);
    }
    resources = body.resources
      .map((item) => ({
        title: typeof item?.title === "string" ? item.title.trim() : "",
        url: typeof item?.url === "string" ? item.url.trim() : "",
      }))
      .filter((item) => item.title || item.url);

    for (const item of resources) {
      if (!item.title || item.title.length > 100) {
        throw new AppError("Each link title must be 1 to 100 characters", 400);
      }
      if (!item.url || item.url.length > 500 || !isValidHttpUrl(item.url)) {
        throw new AppError("Each resource link must be a valid http:// or https:// URL", 400);
      }
    }
  }

  return { title, description, level, videoUrl, resources };
}

export async function getCourses(req, res) {
  res.json({ courses: await listCourses(req.user.id) });
}

export async function getCourse(req, res) {
  const course = await findCourse(idFrom(req.params.id), req.user.id);
  if (!course) throw new AppError("Course not found", 404);
  res.json({ course });
}

export async function createCourse(req, res) {
  const id = await insertCourse({ ...courseInput(req.body), adminId: req.user.id });
  const course = await findCourse(id, req.user.id);
  res.status(201).json({ message: "Course created", course });
}

export async function editCourse(req, res) {
  const id = idFrom(req.params.id);
  if (!(await updateCourse(id, courseInput(req.body)))) throw new AppError("Course not found", 404);
  res.json({ message: "Course updated", course: await findCourse(id, req.user.id) });
}

export async function removeCourse(req, res) {
  if (!(await deleteCourse(idFrom(req.params.id)))) throw new AppError("Course not found", 404);
  res.json({ message: "Course deleted" });
}

export async function enrollCourse(req, res) {
  const id = idFrom(req.params.id);
  if (!(await findCourse(id, req.user.id))) throw new AppError("Course not found", 404);
  await enroll(req.user.id, id);
  res.status(201).json({ message: "Enrolled in course" });
}

export async function unenrollCourse(req, res) {
  const id = idFrom(req.params.id);
  await unenroll(req.user.id, id);
  res.json({ message: "Enrollment removed" });
}

export async function favouriteCourse(req, res) {
  const id = idFrom(req.params.id);
  if (!(await courseExists(id))) throw new AppError("Course not found", 404);
  await addCourseFavourite(req.user.id, id);
  res.json({ message: "Course added to favourites" });
}

export async function unfavouriteCourse(req, res) {
  const id = idFrom(req.params.id);
  await removeCourseFavourite(req.user.id, id);
  res.json({ message: "Course removed from favourites" });
}

export async function requireEnrollment(req, res, next) {
  const courseId = idFrom(req.params.id);
  if (req.user.role !== "admin" && !(await isEnrolled(req.user.id, courseId))) {
    throw new AppError("Enroll in this course before opening its lessons", 403);
  }
  next();
}
