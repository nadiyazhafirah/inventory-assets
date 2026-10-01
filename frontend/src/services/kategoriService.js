import api from "./api"; // atau instance axios Anda

// Get semua kategori (untuk tabel utama)
export const getKategori = async () => {
    const response = await api.get("/kategori");
    return response.data;
};

// Get kategori yang HANYA AKTIF (untuk dropdown pada Form Aset)
export const getKategoriAktif = async () => {
    const response = await api.get("/kategori/aktif");
    return response.data;
};

// Tambah kategori baru
export const createKategori = async (data) => {
    const response = await api.post("/kategori", data);
    return response.data;
};

// Update nama kategori
export const updateKategori = async (id, data) => {
    const response = await api.patch(`/kategori/${id}`, data);
    return response.data;
};

// Toggle status Aktif / Nonaktif
export const toggleAktifKategori = async (id) => {
    const response = await api.patch(`/kategori/${id}/toggle`);
    return response.data;
};