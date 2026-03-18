import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  banUser,
  unbanUser,
  deleteUser,
} from "./users.service.js";
import { authorize } from "../../common/middleware/authorize.js";
import { auth } from "../../common/middleware/authinticate.js";

const router = Router();
router.get("/", auth, authorize("admin"), getAllUsers);
router.get("/:id", auth, authorize("admin"), getUserById);
router.patch("/ban/:id", auth, authorize("admin"), banUser);
router.patch("/unban/:id", auth, authorize("admin"), unbanUser);
router.delete("/:id", auth, authorize("admin"), deleteUser);

export default router;
