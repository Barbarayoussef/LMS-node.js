import { Router } from "express";
import {
  createCourse,
  getAllCourses,
  getCourseById,
  editCourse,
  deleteCourse,
  getMyCourses,
} from "./courses.service.js";
import { authorize } from "../../common/middleware/authorize.js";
import { auth } from "../../common/middleware/authinticate.js";
import { courseSchema } from "./courses.validation.js";
import { validation } from "../../common/utils/validation.js";

let router = Router();
router.post(
  "/create",
  auth,
  authorize("teacher"),
  validation(courseSchema),
  createCourse,
);
router.get("/my", auth, authorize("teacher"), getMyCourses);
router.get("/", getAllCourses);
router.get("/:id", getCourseById);
router.put(
  "/edit/:courseId",
  auth,
  authorize("teacher"),
  validation(courseSchema),
  editCourse,
);
router.delete("/delete/:courseId", auth, authorize("teacher"), deleteCourse);

export default router;
