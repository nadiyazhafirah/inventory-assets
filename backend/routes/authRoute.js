import express from "express";
import { register, login, getMe } from "../controllers/authController.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

// 🟢 BENAR (tanpa menuliskan "/auth" di awal)
router.post("/register", register); // Endpoint: /api/auth/register
router.post("/login", login);       // Endpoint: /api/auth/login
router.get("/me", verifyToken, getMe); // Endpoint: /api/auth/me

export default router;