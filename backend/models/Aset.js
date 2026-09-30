import { DataTypes } from "sequelize";
import db from "../config/database.js";

const Aset = db.define(
    "aset",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        kode_aset: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        nama_aset: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        kategori_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        jumlah: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
        },
        kondisi: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "Baik",
        },
        lokasi: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        foto: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        tanggal_perolehan: {
            type: DataTypes.DATEONLY,
            allowNull: true,
            validate: {
                isBeforeOrToday(value) {
                    if (value) {
                        const inputDate = new Date(value);
                        const today = new Date();

                        // Reset waktu ke 00:00:00 agar hanya membandingkan tanggal
                        inputDate.setHours(0, 0, 0, 0);
                        today.setHours(0, 0, 0, 0);

                        if (inputDate > today) {
                            throw new Error("Tanggal perolehan tidak boleh lebih besar dari hari ini");
                        }
                    }
                },
            },
        },
    },
    {
        tableName: "aset",
    },
);

export default Aset;