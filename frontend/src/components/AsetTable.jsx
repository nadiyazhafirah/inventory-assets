import { Link } from "react-router-dom";
import { API_URL } from "../services/api";
import { kondisiBadge } from "../utils/kondisi";

const AsetTable = ({ items, startNumber, onDelete, sortField, sortOrder, onSort }) => {
    // Helper indikator panah sorting
    const renderSortIcon = (field) => {
        if (sortField !== field) return " ↕";
        return sortOrder === "asc" ? " ↑" : " ↓";
    };

    return (
        /* Penambahan overflow-x-auto, border, & rounded-lg agar scrollbar halus di HP */
        <div className="w-full overflow-x-auto rounded-lg border border-base-200">
            {/* whitespace-nowrap mencegah teks terpotong secara vertikal/berantakan pada layar kecil */}
            <table className="table table-zebra w-full whitespace-nowrap text-sm">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Foto</th>
                        <th>Kode</th>
                        {/* Header yang dapat diklik untuk menyortir data */}
                        <th
                            className="cursor-pointer select-none hover:bg-base-200"
                            onClick={() => onSort("nama_aset")}
                        >
                            Nama Aset {renderSortIcon("nama_aset")}
                        </th>
                        <th>Kategori</th>
                        <th>Lokasi</th>
                        <th
                            className="cursor-pointer select-none hover:bg-base-200"
                            onClick={() => onSort("jumlah")}
                        >
                            Jumlah {renderSortIcon("jumlah")}
                        </th>
                        <th>Tanggal Perolehan</th>
                        <th>Kondisi</th>
                        <th className="text-center">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item, index) => (
                        <tr key={item.id}>
                            <td>{startNumber + index}</td>
                            <td>
                                {item.foto ? (
                                    <img
                                        src={`${API_URL}/uploads/${item.foto}`}
                                        alt={item.nama_aset}
                                        className="h-10 w-10 min-w-10 rounded object-cover"
                                    />
                                ) : (
                                    <div className="flex h-10 w-10 min-w-10 items-center justify-center rounded bg-base-200 text-xs">
                                        N/A
                                    </div>
                                )}
                            </td>
                            <td className="font-mono text-xs">{item.kode_aset}</td>
                            <td className="font-medium">{item.nama_aset}</td>
                            <td>{item.kategori?.nama_kategori || "-"}</td>
                            <td>{item.lokasi || "-"}</td>
                            <td>{item.jumlah}</td>
                            <td>{item.tanggal_perolehan ? item.tanggal_perolehan : "-"}</td>
                            <td>
                                <span className={`badge ${kondisiBadge[item.kondisi]} badge-sm`}>
                                    {item.kondisi}
                                </span>
                            </td>
                            <td>
                                <div className="flex items-center justify-center gap-1.5">
                                    {/* Tombol Detail */}
                                    <Link
                                        to={`/aset/${item.id}`}
                                        className="btn btn-info btn-xs"
                                    >
                                        Detail
                                    </Link>
                                    <Link
                                        to={`/aset/${item.id}/edit`}
                                        className="btn btn-warning btn-xs"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        type="button"
                                        className="btn btn-error btn-xs"
                                        onClick={() => onDelete(item)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AsetTable;