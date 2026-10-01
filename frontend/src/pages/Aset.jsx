import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AsetTable from "../components/AsetTable";
import Pagination from "../components/Pagination";
import { deleteAset, getAset } from "../services/asetService";
import { getKategori } from "../services/kategoriService";
import { KONDISI } from "../utils/kondisi";

const LIMIT = 5;

const Aset = () => {
    // data dari server
    const [items, setItems] = useState([]);
    const [pagination, setPagination] = useState({ totalPages: 1, totalItems: 0 });
    const [kategoriList, setKategoriList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");

    // state parameter query
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [kategoriId, setKategoriId] = useState("");
    const [kondisi, setKondisi] = useState("");
    const [page, setPage] = useState(1);
    const [refreshKey, setRefreshKey] = useState(0);

    // state untuk sorting
    const [sortField, setSortField] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");

    // state untuk Modal Konfirmasi DaisyUI & Toast
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedAset, setSelectedAset] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [toastMessage, setToastMessage] = useState("");

    // ambil daftar kategori untuk dropdown filter
    useEffect(() => {
        async function loadKategori() {
            try {
                const response = await getKategori();
                setKategoriList(response.data);
            } catch {
                // dropdown filter tetap kosong
            }
        }
        loadKategori();
    }, []);

    // debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(searchInput);
            setPage(1);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchInput]);

    // ambil data aset
    useEffect(() => {
        let ignore = false;
        async function loadAset() {
            try {
                setLoading(true);
                setError("");
                const response = await getAset({
                    search,
                    kategori_id: kategoriId,
                    kondisi,
                    page,
                    limit: LIMIT,
                    sortBy: sortField,
                    sortOrder: sortOrder,
                });
                if (!ignore) {
                    setItems(response.data);
                    setPagination(response.pagination);
                }
            } catch {
                if (!ignore) setError("Gagal memuat data aset.");
            } finally {
                if (!ignore) setLoading(false);
            }
        }
        loadAset();
        return () => {
            ignore = true;
        };
    }, [search, kategoriId, kondisi, page, refreshKey, sortField, sortOrder]);

    function handleKategoriChange(e) {
        setKategoriId(e.target.value);
        setPage(1);
    }

    function handleKondisiChange(e) {
        setKondisi(e.target.value);
        setPage(1);
    }

    function handleResetFilter() {
        setSearchInput("");
        setSearch("");
        setKategoriId("");
        setKondisi("");
        setSortField("");
        setSortOrder("asc");
        setPage(1);
    }

    function handleSort(field) {
        if (sortField === field) {
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
        } else {
            setSortField(field);
            setSortOrder("asc");
        }
        setPage(1);
    }

    // Buka Modal Konfirmasi DaisyUI
    function openDeleteModal(item) {
        setSelectedAset(item);
        setDeleteModalOpen(true);
    }

    // Eksekusi Hapus Aset dari Modal
    async function confirmDelete() {
        if (!selectedAset) return;
        try {
            setIsDeleting(true);
            setActionError("");
            await deleteAset(selectedAset.id);

            // Tampilkan Toast Sukses
            showToast(`Aset "${selectedAset.nama_aset}" berhasil dihapus!`);

            setDeleteModalOpen(false);
            setSelectedAset(null);

            if (items.length === 1 && page > 1) {
                setPage(page - 1);
            } else {
                setRefreshKey((key) => key + 1);
            }
        } catch (err) {
            setActionError(err.response?.data?.message || "Gagal menghapus aset.");
        } finally {
            setIsDeleting(false);
        }
    }

    // Helper Toast
    function showToast(msg) {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(""), 3000);
    }

    return (
        <main className="min-h-screen bg-base-200 p-4 sm:p-6">
            <div className="mx-auto max-w-7xl">
                <section className="card bg-base-100 shadow-sm">
                    <div className="card-body p-4 sm:p-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <h1 className="card-title text-xl sm:text-2xl">Daftar Aset</h1>
                            <Link to="/aset/create" className="btn btn-primary btn-sm w-full sm:w-auto">
                                Tambah Aset
                            </Link>
                        </div>

                        {/* Grid Filter */}
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            <input
                                type="text"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                className="input input-bordered w-full"
                                placeholder="Cari nama/kode..."
                            />
                            <select
                                value={kategoriId}
                                onChange={handleKategoriChange}
                                className="select select-bordered w-full"
                            >
                                <option value="">Semua kategori</option>
                                {kategoriList.map((k) => (
                                    <option key={k.id} value={k.id}>
                                        {k.nama_kategori}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={kondisi}
                                onChange={handleKondisiChange}
                                className="select select-bordered w-full"
                            >
                                <option value="">Semua kondisi</option>
                                {KONDISI.map((k) => (
                                    <option key={k} value={k}>
                                        {k}
                                    </option>
                                ))}
                            </select>
                            <button
                                type="button"
                                onClick={handleResetFilter}
                                className="btn btn-outline btn-secondary w-full"
                            >
                                Reset Filter
                            </button>
                        </div>

                        {actionError && (
                            <div className="alert alert-error">
                                <span>{actionError}</span>
                            </div>
                        )}

                        {loading ? (
                            <p className="py-4 text-center">Memuat data...</p>
                        ) : error ? (
                            <div className="alert alert-error">
                                <span>{error}</span>
                            </div>
                        ) : items.length === 0 ? (
                            <p className="py-4 text-center">Belum ada data aset.</p>
                        ) : (
                            <>
                                <AsetTable
                                    items={items}
                                    startNumber={(page - 1) * LIMIT + 1}
                                    onDelete={openDeleteModal}
                                    sortField={sortField}
                                    sortOrder={sortOrder}
                                    onSort={handleSort}
                                />
                                <div className="flex flex-col items-center justify-between gap-3 sm:flex-row mt-4">
                                    <p className="text-xs sm:text-sm text-gray-500">
                                        Menampilkan {items.length} dari {pagination.totalItems} aset
                                    </p>
                                    <Pagination
                                        page={page}
                                        totalPages={pagination.totalPages}
                                        onPageChange={setPage}
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </section>
            </div>

            {/* Modal Konfirmasi Hapus (DaisyUI) */}
            {deleteModalOpen && (
                <div className="modal modal-open">
                    <div className="modal-box">
                        <h3 className="font-bold text-lg text-error">Konfirmasi Hapus</h3>
                        <p className="py-4">
                            Apakah Anda yakin ingin menghapus aset{" "}
                            <span className="font-semibold">"{selectedAset?.nama_aset}"</span>?
                        </p>
                        <div className="modal-action">
                            <button
                                type="button"
                                className="btn btn-ghost"
                                onClick={() => setDeleteModalOpen(false)}
                                disabled={isDeleting}
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                className="btn btn-error"
                                onClick={confirmDelete}
                                disabled={isDeleting}
                            >
                                {isDeleting ? "Menghapus..." : "Hapus"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast Notifikasi (DaisyUI) */}
            {toastMessage && (
                <div className="toast toast-end toast-bottom z-50">
                    <div className="alert alert-success text-white shadow-lg">
                        <span>{toastMessage}</span>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Aset;