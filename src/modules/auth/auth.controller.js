import { Router } from "express";
import { login, Register } from "./auth.service.js";
import { validation } from "../../common/utils/validation.js";
import { signupSchema, loginSchema } from "./auth.validation.js";
import { auth } from "../../common/middleware/authinticate.js";

const router = Router();

router.post("/register", validation(signupSchema), Register);
router.post("/login", validation(loginSchema), login);

export default router;
