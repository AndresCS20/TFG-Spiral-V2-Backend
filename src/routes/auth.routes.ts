import { Request, Response, Router } from "express";
import { authRegister, authLogin, checkPassword } from "../controllers/auth.controller";
import { authRateLimiter } from "../middleware/rateLimiter.middleware";
import { validate } from "../middleware/validate.middleware";
import { loginSchema, registerSchema, checkPasswordSchema } from "../schemas/auth.schema";

const router = Router();
router.post("/register", authRateLimiter, validate(registerSchema), authRegister);
router.post("/login", authRateLimiter, validate(loginSchema), authLogin);
router.post("/checkPassword", authRateLimiter, validate(checkPasswordSchema), checkPassword);

export { router };