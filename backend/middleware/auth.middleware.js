import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "rahasia_super_aman_123";

// 1. Middleware Verifikasi Token JWT
export const verifyToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Akses ditolak. Token tidak ditemukan" });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Berisi { id, nama, email, role } dari payload JWT
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token tidak valid atau telah kadaluwarsa" });
    }
};

// 2. Middleware Khusus Role Admin (Tantangan 3)
export const isAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            message: "Akses ditolak. Fitur ini hanya dapat diakses oleh Admin"
        });
    }
    next();
};