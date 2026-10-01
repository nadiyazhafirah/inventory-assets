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
import { verifyToken, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// Statistik dan Daftar Aset dapat diakses oleh Admin maupun Petugas
router.get("/statistik", verifyToken, getStatistik);
router.get("/", verifyToken, getAset);
router.get("/:id", verifyToken, getAsetById);

// Tambah & Edit Aset dapat dilakukan oleh Admin maupun Petugas
router.post("/", verifyToken, uploadFoto, createAset);
router.patch("/:id", verifyToken, uploadFoto, updateAset);

// Hapus Aset dibatasi KHUSUS untuk Admin (Tantangan 3)
router.delete("/:id", verifyToken, isAdmin, deleteAset);

export default router;