import { Router } from "express";
import {
  addSession,
  listSessionsOnCourse,
  getSession,
  editSession,
  deleteSession,
  streamVideo,
  downloadPdf,
} from "./session.service.js";
import { auth } from "../../common/middleware/authinticate.js";
import { authorize } from "../../common/middleware/authorize.js";
import { uploadFile } from "../../common/middleware/multer.js";
import { validation } from "../../common/utils/validation.js";
import { sessionSchema } from "./session.validation.js";
const router = Router();

router.post(
  "/course/:courseId/session",
  auth,
  authorize("teacher"),
  uploadFile.single("file"),
  validation(sessionSchema),
  addSession,
);
router.get("/course/:courseId/sessions", auth, listSessionsOnCourse);
router.get("/session/:id", getSession);
router.put(
  "/session/:id",
  auth,
  authorize("teacher"),
  uploadFile.single("file"),
  validation(sessionSchema),
  editSession,
);
router.delete("/session/:id", auth, authorize("teacher"), deleteSession);
router.get("/sessions/:id/stream", auth, authorize("student"), streamVideo);
router.get("/session/:sessionId/pdf", auth, authorize("student"), downloadPdf);
export default router;
