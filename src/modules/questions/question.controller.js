import { Router } from "express";
import {
  addQuestion,
  deleteQuestion,
  editQuestion,
  getQuestionsOnSession,
  submitAnswer,
} from "./question.service.js";
import { auth } from "../../common/middleware/authinticate.js";
import { authorize } from "../../common/middleware/authorize.js";
import { validation } from "../../common/utils/validation.js";
import { questionSchema } from "./question.validation.js";

let router = Router();
router.post(
  "/api/sessions/:sessionId/questions",
  auth,
  authorize("teacher"),
  validation(questionSchema),
  addQuestion,
  deleteQuestion,
  editQuestion,
);

router.get(
  "/api/sessions/:sessionId/questions",
  auth,
  authorize("student"),
  getQuestionsOnSession,
);
router.delete("/api/questions/:id", auth, authorize("teacher"), deleteQuestion);
router.put(
  "/api/questions/:id",
  auth,
  authorize("teacher"),
  validation(questionSchema),
  editQuestion,
);
router.post(
  "/api/sessions/:sessionId/submit",
  auth,
  authorize("student"),
  submitAnswer,
);

export default router;
