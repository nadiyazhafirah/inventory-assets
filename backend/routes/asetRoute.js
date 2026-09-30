import express from "express";
import {
    getAset,
    getAsetById,
    createAset,
    updateAset,
    deleteAset,
    getStatistik,
} from "../controllers/asetController.js";
import { uploadFoto } from "../middleware/upload.middleware.js";
// 🟢 GUNAKAN 'verifyToken'
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/statistik", verifyToken, getStatistik);
router.get("/", verifyToken, getAset);
router.get("/:id", verifyToken, getAsetById);
router.post("/", verifyToken, uploadFoto, createAset);
router.patch("/:id", verifyToken, uploadFoto, updateAset);
router.delete("/:id", verifyToken, deleteAset);

export default router;