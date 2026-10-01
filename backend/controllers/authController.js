import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const JWT_SECRET = process.env.JWT_SECRET || "rahasia_super_aman_123";

const serverError = (res, error) => {
    console.error(error);
    return res.status(500).json({ message: "Terjadi kesalahan pada server" });
};

// 1. Register
export const register = async (req, res) => {
    try {
        const { nama, email, password, role } = req.body;

        if (!nama || !email || !password) {
            return res.status(400).json({ message: "Semua field wajib diisi" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password minimal 6 karakter" });
        }

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(409).json({ message: "Email sudah terdaftar" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Menentukan role (default ke 'petugas' jika tidak diisi)
        const userRole = role && ['admin', 'user'].includes(role) ? role : 'user';

        const newUser = await User.create({
            nama: nama.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword,
            role: userRole,
        });

        return res.status(201).json({
            message: "Registrasi berhasil",
            user: {
                id: newUser.id,
                nama: newUser.nama,
                email: newUser.email,
                role: newUser.role,
            },
        });
    } catch (error) {
        return serverError(res, error);
    }
};

// 2. Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email dan password wajib diisi" });
        }

        const user = await User.findOne({ where: { email: email.trim().toLowerCase() } });
        if (!user) {
            return res.status(401).json({ message: "Email atau password salah" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Email atau password salah" });
        }

        // Menyimpan role pada payload JWT
        const token = jwt.sign(
            { id: user.id, nama: user.nama, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "Login berhasil",
            token,
            user: {
                id: user.id,
                nama: user.nama,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        return serverError(res, error);
    }
};

// 3. Get Me / Profil User
export const getMe = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: ["id", "nama", "email", "role", "createdAt"],
        });

        if (!user) {
            return res.status(404).json({ message: "User tidak ditemukan" });
        }

        return res.status(200).json({ user });
    } catch (error) {
        return serverError(res, error);
    }
};