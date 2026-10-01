import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AsetForm from "../components/AsetForm";
import { getAsetById, updateAset } from "../services/asetService";
import { getKategori } from "../services/kategoriService";

const EditAset = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [aset, setAset] = useState(null);
    const [kategoriList, setKategoriList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [submitError, setSubmitError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadData() {
            try {
                const [asetRes, kategoriRes] = await Promise.all([
                    getAsetById(id),
                    getKategori(),
                ]);
                if (isMounted) {
                    setAset(asetRes.data);
                    setKategoriList(kategoriRes.data || []);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.status === 404
                            ? "Aset tidak ditemukan."
                            : "Gagal memuat data.",
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadData();

        return () => {
            isMounted = false;
        };
    }, [id]);

    async function handleSubmit(formData) {
        try {
            setSaving(true);
            setSubmitError("");
            await updateAset(id, formData);

            // Redirect ke /aset dengan membawa state pesan toast sukses
            navigate("/aset", {
                state: { toast: "Aset berhasil diperbarui!" },
            });
        } catch (err) {
            setSubmitError(
                err.response?.data?.message || "Gagal memperbarui aset.",
            );
            setSaving(false);
        }
    }

    return (
        <main className="min-h-screen bg-base-200 p-4 sm:p-6">
            <div className="mx-auto max-w-2xl">
                <section className="card bg-base-100 shadow-sm">
                    <div className="card-body p-4 sm:p-6">
                        <h1 className="card-title text-xl sm:text-2xl mb-2">Edit Aset</h1>
                        {loading ? (
                            <div className="flex items-center justify-center p-4">
                                <p className="text-gray-500">Memuat data...</p>
                            </div>
                        ) : error ? (
                            <div className="alert alert-error">
                                <span>{error}</span>
                            </div>
                        ) : (
                            <>
                                {submitError && (
                                    <div className="alert alert-error mb-4">
                                        <span>{submitError}</span>
                                    </div>
                                )}
                                <AsetForm
                                    initialData={aset}
                                    kategoriList={kategoriList}
                                    onSubmit={handleSubmit}
                                    saving={saving}
                                    submitLabel="Simpan Perubahan"
                                />
                            </>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default EditAset;