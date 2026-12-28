import express from "express";
import studentsRoutes from "./src/routes/studentRoutes.js"
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { ensureDatabase, testConnection } from "./src/config/db.js";
import { initDb } from "./src/config/initDb.js";
import cookieParser from "cookie-parser";
import { protect, restrictTo } from "./src/middleware/authMiddleware.js";
import authRoutes from "./src/routes/authRoutes.js"
import announcementRoutes from "./src/routes/announcementRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import { UPLOAD_ROOT } from "./src/utils/files.js";
import cors from "cors";
import topicRoutes from "./src/routes/topicRoutes.js";
import adminStudentRoutes from "./src/routes/adminStudentRoutes.js";
import courseRoutes from "./src/routes/courseRoutes.js";
const app = express();
const PORT = 8000;

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
  res.send("Backend says hello to you!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "class",
    version: "v1.2.1",
  });
});

// Legacy in-memory student CRUD is admin-only. The live Students page uses /api/admin/students.
app.use("/api/students", protect, restrictTo("admin"), studentsRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/topics", topicRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/admin/students", adminStudentRoutes);
app.use(
  "/uploads",
  express.static(UPLOAD_ROOT, {
    index: false,
    setHeaders: (res) => res.set("X-Content-Type-Options", "nosniff"),
  }),
);

app.use("/api/profile", profileRoutes);
app.get("/api/admin/ping", protect, restrictTo("admin"), (req, res) => {
  res.json({ message: "Hello admin" });
});
app.use(notFound);
app.use(errorHandler);

async function start() {
  try{
    await initDb();
    app.listen(PORT, ()=>{
      console.log(`Server started at ${PORT}`)
    });
  }catch(error){
    console.error("Could not start the server: ", error.message);
    process.exit();
  }
}
start()
