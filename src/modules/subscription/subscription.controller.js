import { Router } from "express";
import { addSubscription, studentEnrolled } from "./subscription.service.js";
import { auth } from "../../common/middleware/authinticate.js";
import { authorize } from "../../common/middleware/authorize.js";

const router = Router();
router.post(
  "/courses/:id/subscribe",
  auth,
  authorize("student"),
  addSubscription,
);

router.get("/enrollments/my", auth, authorize("student"), studentEnrolled);

export default router;
