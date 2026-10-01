import express from "express";
import {
    getKategori,
    createKategori,
    updateKategori,
    toggleAktifKategori,
    deleteKategori,
} from "../controllers/kategoriController.js";
import { verifyToken, isAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

// Semua user (Admin & Petugas) dapat melihat daftar kategori
router.get("/", verifyToken, getKategori);

// Menambah & mengubah kategori (Admin & Petugas)
router.post("/", verifyToken, createKategori);
router.patch("/:id", verifyToken, updateKategori);

// Toggle Status Aktif / Nonaktif Kategori (Tantangan 2)
router.patch("/:id/toggle", verifyToken, toggleAktifKategori);

// Hapus Kategori - Dibatasi hanya untuk Admin (Tantangan 3)
router.delete("/:id", verifyToken, isAdmin, deleteKategori);


export default router;