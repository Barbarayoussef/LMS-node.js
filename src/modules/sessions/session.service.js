import { courseModel } from "../../models/course.model.js";
import { enrollmentModel } from "../../models/enrollment.model.js";
import { sessionModel } from "../../models/session.model.js";
import fs from "fs";

export const addSession = async (req, res) => {
  let { courseId } = req.params;
  let foundCourse = await courseModel.findById(courseId);
  if (!foundCourse) {
    return res.status(400).json({ message: "Course not found" });
  }
  if (foundCourse.teacher.toString() != req.user.id.toString()) {
    return res.status(400).json({
      message: "You are not authorized to add session to this course",
    });
  }
  let { title, order, contentType, duration, question } = req.body;
  if (!req.file) {
    return res.status(400).json({ message: "File required" });
  }
  const file = req.file;
  if (file.mimetype === "application/pdf" && file.size > 20 * 1024 * 1024) {
    fs.unlinkSync(file.path);
    return res.status(400).json({ message: "pdf size is big" });
  }

  if (file.mimetype.startsWith("video") && file.size > 500 * 1024 * 1024) {
    fs.unlinkSync(file.path);
    return res.status(400).json({ message: "video size is big" });
  }
  let session = await sessionModel.create({
    course: courseId,
    title,
    order,
    contentType,
    filePath: file.path,
    duration,
    question,
  });
  return res
    .status(200)
    .json({ message: "Session added successfully", session });
};

export const listSessionsOnCourse = async (req, res) => {
  let { courseId } = req.params;

  let role = req.user.role;
  if (role == "student") {
    let enrollment = await enrollmentModel.findOne({
      course: courseId,
      student: req.user.id,
    });
    if (!enrollment) {
      return res
        .status(400)
        .json({ message: "You are not enrolled in this course" });
    }
    let sessions = await sessionModel.find({ course: courseId });
    return res.status(200).json({ message: "Sessions found", sessions });
  }
  if (role == "teacher") {
    let sessions = await sessionModel.find({ course: courseId });
    return res.status(200).json({ message: "Sessions found", sessions });
  }
  return res.status(400).json({ message: "Invalid role" });
};

export const getSession = async (req, res) => {
  let { id } = req.params;
  let session = await sessionModel.findById(id);
  if (!session) {
    return res.status(400).json({ message: "Session not found" });
  }
  return res.status(200).json({ message: "Session found", session });
};
export const editSession = async (req, res) => {
  let { id } = req.params;
  let teacherId = req.user.id;
  let session = await sessionModel.findById(id);
  if (!session) {
    return res.status(400).json({ message: "Session not found" });
  }
  let course = await courseModel.findById(session.course);
  if (!course) {
    if (req.file) fs.unlinkSync(req.file.path);
    return res.status(400).json({ message: "Course not found" });
  }
  if (course.teacher.toString() != teacherId.toString()) {
    return res
      .status(400)
      .json({ message: "You are not authorized to edit this session" });
  }
  let { title, order, contentType, duration, question } = req.body;

  let file = "";
  if (req.file) {
    file = req.file;
    if (file.mimetype === "application/pdf" && file.size > 20 * 1024 * 1024) {
      fs.unlinkSync(file.path);
      return res.status(400).json({ message: "pdf size is big" });
    }

    if (file.mimetype.startsWith("video") && file.size > 500 * 1024 * 1024) {
      fs.unlinkSync(file.path);
      return res.status(400).json({ message: "video size is big" });
    }
    if (session.filePath && fs.existsSync(session.filePath)) {
      fs.unlinkSync(session.filePath);
    }

    session.filePath = file.path;
  }

  session.title = title || session.title;
  session.order = order || session.order;
  session.contentType = contentType || session.contentType;
  session.filePath = file.path || session.filePath;
  session.duration = duration || session.duration;
  session.question = question || session.question;
  await session.save();
  return res
    .status(200)
    .json({ message: "Session edited successfully", session });
};

export const deleteSession = async (req, res) => {
  let { id } = req.params;
  let teacherId = req.user.id;
  let session = await sessionModel.findById(id);
  if (!session) {
    return res.status(400).json({ message: "Session not found" });
  }
  let course = await courseModel.findById(session.course);
  if (course.teacher.toString() != teacherId.toString()) {
    return res
      .status(400)
      .json({ message: "You are not authorized to delete this session" });
  }

  try {
    await fs.unlink(session.filePath);
    await sessionModel.findByIdAndDelete(id);
    return res.status(200).json({ message: "Session deleted successfully" });
  } catch (err) {
    console.log(err);
  }
};

export const streamVideo = async (req, res) => {
  let { id } = req.params;
  let session = await sessionModel.findById(id);
  if (!session) {
    return res.status(400).json({ message: "Session not found" });
  }
  let completed = await enrollmentModel.findOne({
    course: session.course,
    student: req.user.id,
  });
  if (!completed) {
    return res
      .status(403)
      .json({ message: "You are not enrolled in this course" });
  }
  let lastOrder = 0;
  if (completed.completeSessions && completed.completeSessions.length > 0) {
    let lastCompletedSession =
      await completed.completeSessions[completed.completeSessions.length - 1];
    let lastCompletedSessionOrder =
      await sessionModel.findById(lastCompletedSession);
    if (lastCompletedSessionOrder) {
      lastOrder = lastCompletedSessionOrder.order;
    }
  }

  if (!(session.order - lastOrder == 1)) {
    return res
      .status(400)
      .json({ message: "You have not completed the previous session" });
  }
  const path = session.filePath;
  const fileSize = fs.statSync(path).size;
  const range = req.headers.range;
  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    console.log(parts);

    const start = parseInt(parts[0]);
    const end = parts[1] ? parseInt(parts[1]) : fileSize - 1;
    const contentLength = end - start + 1;

    const file = fs.createReadStream(path, { start, end });
    const headers = {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": contentLength,
      "Content-Type": "video/mp4",
    };
    res.writeHead(206, headers);
    file.pipe(res);
  } else {
    const headers = {
      "Content-Length": fileSize,
      "Content-Type": "video/",
    };
    res.writeHead(200, headers);
    fs.createReadStream(path).pipe(res);
  }
};

export const downloadPdf = async (req, res) => {
  let { sessionId } = req.params;
  let session = await sessionModel.findById(sessionId);
  console.log(session);

  if (!session) {
    return res.status(400).json({ message: "Session not found" });
  }

  let courseId = session.course;
  let enrollment = await enrollmentModel.findOne({
    course: courseId,
    student: req.user.id,
  });
  if (!enrollment) {
    return res
      .status(403)
      .json({ message: "You are not enrolled in this course" });
  }
  let lastOrder = 0;
  if (enrollment.completeSessions && enrollment.completeSessions.length > 0) {
    let lastCompletedSession =
      await enrollment.completeSessions[enrollment.completeSessions.length - 1];
    let lastCompletedSessionOrder =
      await sessionModel.findById(lastCompletedSession);
    if (lastCompletedSessionOrder) {
      lastOrder = lastCompletedSessionOrder.order;
    }
  }

  if (!(session.order - lastOrder == 1)) {
    return res
      .status(400)
      .json({ message: "You have not completed the previous session" });
  }
  res.download(session.filePath);
};
