import { Link } from "react-router-dom";
import { API_URL } from "../services/api";
import { kondisiBadge } from "../utils/kondisi";

const AsetTable = ({ items, startNumber, onDelete }) => {
    return (
        <div className="overflow-x-auto">
            <table className="table">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Foto</th>
                        <th>Kode</th>
                        <th>Nama Aset</th>
                        <th>Kategori</th>
                        <th>Lokasi</th>
                        <th>Jumlah</th>
                        <th>Tanggal Perolehan</th>
                        <th>Kondisi</th>
                        <th>Action</th>
                        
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
                                        className="h-12 w-12 rounded object-cover"
                                    />
                                ) : (
                                    <div className="flex h-12 w-12 items-center justify-center rounded bg-base-200 text-xs">
                                        N/A
                                    </div>
                                )}
                            </td>
                            <td>{item.kode_aset}</td>
                            <td>{item.nama_aset}</td>
                            <td>{item.kategori?.nama_kategori}</td>
                            <td>{item.lokasi}</td>
                            <td>{item.jumlah}</td>
                            <td>{item.tanggal_perolehan ? item.tanggal_perolehan : "-"}</td>
                            <td>
                                <span className={`badge ${kondisiBadge[item.kondisi]}`}>
                                    {item.kondisi}
                                </span>
                            </td>
                            <td>
                                <div className="flex gap-2">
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