import express from "express";
import {
    getKategori,
    createKategori,
    updateKategori,
    deleteKategori,
} from "../controllers/kategoriController.js";
// 🟢 UBAH 'authMiddleware' MENJADI 'verifyToken'
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", verifyToken, getKategori);
router.post("/", verifyToken, createKategori);
router.patch("/:id", verifyToken, updateKategori);
router.delete("/:id", verifyToken, deleteKategori);

export default router;