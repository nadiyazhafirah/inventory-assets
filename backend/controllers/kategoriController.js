import { Op } from "sequelize";
import { Aset, Kategori } from "../models/index.js";

const serverError = (res, error) => {
    console.error(error);
    return res.status(500).json({ message: "Terjadi kesalahan pada server" });
};

const validasiNama = (nama) => {
    if (!nama || nama.trim().length < 3) {
        return "Nama kategori minimal 3 karakter";
    }
    return null;
};

// 1. Tampilkan semua kategori beserta jumlah aset
export const getKategori = async (req, res) => {
    try {
        const categories = await Kategori.findAll({
            order: [["id", "DESC"]],
        });

        // Hitung total aset per kategori secara paralel
        const data = await Promise.all(
            categories.map(async (kat) => {
                const total_aset = await Aset.count({
                    where: { kategori_id: kat.id },
                });
                return {
                    ...kat.toJSON(),
                    total_aset,
                };
            })
        );

        return res.status(200).json({ data });
    } catch (error) {
        return serverError(res, error);
    }
};

// 2. Tampilkan detail kategori berdasarkan ID
export const getKategoriById = async (req, res) => {
    try {
        const { id } = req.params;
        const kategori = await Kategori.findByPk(id);

        if (!kategori) {
            return res.status(404).json({ message: "Kategori tidak ditemukan" });
        }

        return res.status(200).json({ data: kategori });
    } catch (error) {
        return serverError(res, error);
    }
};

// 3. Tambah kategori baru
export const createKategori = async (req, res) => {
    try {
        const { nama_kategori } = req.body;

        const errorNama = validasiNama(nama_kategori);
        if (errorNama) {
            return res.status(400).json({ message: errorNama });
        }

        const newKategori = await Kategori.create({
            nama_kategori: nama_kategori.trim(),
        });

        return res.status(201).json({
            message: "Kategori berhasil ditambahkan",
            data: newKategori,
        });
    } catch (error) {
        return serverError(res, error);
    }
};

// 4. Update kategori
export const updateKategori = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_kategori } = req.body;

        const errorNama = validasiNama(nama_kategori);
        if (errorNama) {
            return res.status(400).json({ message: errorNama });
        }

        const kategori = await Kategori.findByPk(id);
        if (!kategori) {
            return res.status(404).json({ message: "Kategori tidak ditemukan" });
        }

        kategori.nama_kategori = nama_kategori.trim();
        await kategori.save();

        return res.status(200).json({
            message: "Kategori berhasil diperbarui",
            data: kategori,
        });
    } catch (error) {
        return serverError(res, error);
    }
};

// 5. Toggle status Aktif / Nonaktif Kategori
export const toggleAktifKategori = async (req, res) => {
    try {
        const { id } = req.params;

        const kategori = await Kategori.findByPk(id);
        if (!kategori) {
            return res.status(404).json({ message: "Kategori tidak ditemukan" });
        }

        kategori.aktif = !kategori.aktif;
        await kategori.save();

        return res.status(200).json({
            message: `Kategori berhasil di-${kategori.aktif ? "aktifkan" : "nonaktifkan"}`,
            data: kategori,
        });
    } catch (error) {
        return serverError(res, error);
    }
};

// 6. Hapus kategori
export const deleteKategori = async (req, res) => {
    try {
        const { id } = req.params;

        const kategori = await Kategori.findByPk(id);
        if (!kategori) {
            return res.status(404).json({ message: "Kategori tidak ditemukan" });
        }

        await kategori.destroy();

        return res.status(200).json({ message: "Kategori berhasil dihapus" });
    } catch (error) {
        return serverError(res, error);
    }
};