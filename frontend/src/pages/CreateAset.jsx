import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AsetForm from "../components/AsetForm";
import { createAset } from "../services/asetService";
import { getKategori } from "../services/kategoriService";

const CreateAset = () => {
    const navigate = useNavigate();
    const [kategoriList, setKategoriList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [submitError, setSubmitError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadKategori() {
            try {
                const response = await getKategori();
                if (isMounted) {
                    setKategoriList(response.data || []);
                }
            } catch (err) {
                if (isMounted) {
                    setError("Gagal memuat data kategori.");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadKategori();

        return () => {
            isMounted = false;
        };
    }, []);

    async function handleSubmit(formData) {
        try {
            setSaving(true);
            setSubmitError("");
            await createAset(formData);

            // Redirect ke /aset dengan membawa state pesan toast sukses
            navigate("/aset", {
                state: { toast: "Aset berhasil ditambahkan!" },
            });
        } catch (err) {
            setSubmitError(
                err.response?.data?.message || "Gagal menyimpan aset. Silakan coba lagi."
            );
            setSaving(false);
        }
    }

    return (
        <main className="min-h-screen bg-base-200 p-4 sm:p-6">
            <div className="mx-auto max-w-2xl">
                <section className="card bg-base-100 shadow-sm">
                    <div className="card-body p-4 sm:p-6">
                        <h1 className="card-title mb-2 text-xl sm:text-2xl">Tambah Aset</h1>

                        {loading ? (
                            <div className="flex items-center justify-center p-4">
                                <p className="text-gray-500">Memuat data...</p>
                            </div>
                        ) : error ? (
                            <div className="alert alert-error">
                                <span>{error}</span>
                            </div>
                        ) : kategoriList.length === 0 ? (
                            <div className="alert alert-warning">
                                <span>
                                    Belum ada kategori.{" "}
                                    <Link to="/kategori" className="link font-semibold">
                                        Tambah kategori
                                    </Link>{" "}
                                    terlebih dahulu.
                                </span>
                            </div>
                        ) : (
                            <>
                                {submitError && (
                                    <div className="alert alert-error mb-4">
                                        <span>{submitError}</span>
                                    </div>
                                )}
                                <AsetForm
                                    kategoriList={kategoriList}
                                    onSubmit={handleSubmit}
                                    saving={saving}
                                    submitLabel="Simpan Aset"
                                />
                            </>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
};

export default CreateAset;