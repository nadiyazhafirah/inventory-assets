import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getAsetById } from "../services/asetService";
import { API_URL } from "../services/api";
import { kondisiBadge } from "../utils/kondisi";

const AsetDetail = () => {
    const { id } = useParams();
    const [aset, setAset] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchDetail() {
            try {
                setLoading(true);
                const res = await getAsetById(id);
                setAset(res.data);
            } catch (err) {
                setError("Gagal memuat detail aset.");
            } finally {
                setLoading(false);
            }
        }
        fetchDetail();
    }, [id]);

    if (loading) return <div className="p-6">Memuat detail...</div>;
    if (error) return <div className="p-6 text-red-500">{error}</div>;
    if (!aset) return <div className="p-6">Aset tidak ditemukan.</div>;

    return (
        <main className="min-h-screen bg-base-200 p-6">
            <div className="mx-auto max-w-4xl">
                <div className="mb-4">
                    <Link to="/aset" className="btn btn-outline btn-sm">
                        &larr; Kembali
                    </Link>
                </div>
                <div className="card bg-base-100 shadow-xl md:card-side">
                    <figure className="md:w-1/2 p-4 bg-base-200 flex items-center justify-center">
                        {aset.foto ? (
                            <img
                                src={`${API_URL}/uploads/${aset.foto}`}
                                alt={aset.nama_aset}
                                className="max-h-96 w-full object-contain rounded-lg"
                            />
                        ) : (
                            <div className="flex h-64 w-full items-center justify-center bg-base-300 text-gray-500 rounded-lg">
                                No Image Available
                            </div>
                        )}
                    </figure>
                    <div className="card-body md:w-1/2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-gray-400">{aset.kode_aset}</span>
                            <span className={`badge ${kondisiBadge[aset.kondisi]} badge-lg`}>
                                {aset.kondisi}
                            </span>
                        </div>
                        <h2 className="card-title text-2xl font-bold">{aset.nama_aset}</h2>

                        <div className="divider my-1"></div>

                        <div className="space-y-3">
                            <div>
                                <span className="text-xs text-gray-500 block">Kategori</span>
                                <span className="font-medium">{aset.kategori?.nama_kategori || "-"}</span>
                            </div>
                            <div>
                                <span className="text-xs text-gray-500 block">Lokasi</span>
                                <span className="font-medium">{aset.lokasi || "-"}</span>
                            </div>
                            <div>
                                <span className="text-xs text-gray-500 block">Jumlah</span>
                                <span className="font-medium">{aset.jumlah}</span>
                            </div>
                            <div>
                                <span className="text-xs text-gray-500 block">Tanggal Perolehan</span>
                                <span className="font-medium">{aset.tanggal_perolehan || "-"}</span>
                            </div>
                        </div>

                        <div className="card-actions justify-end mt-6">
                            <Link to={`/aset/${aset.id}/edit`} className="btn btn-warning btn-sm">
                                Edit Aset
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default AsetDetail;