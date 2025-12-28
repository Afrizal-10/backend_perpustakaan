import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const protect = async (req, res, next) => {
  try {
    // Ambil header Authorization
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({message: "No token provided"});
    }

    // Ambil token dari header
    const token = authHeader.split(" ")[1];

    // Verifikasi token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Ambil user berdasarkan decoded.id
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      return res.status(401).json({message: "User not found"});
    }

    next();
  } catch (err) {
    return res.status(401).json({message: "Unauthorized"});
  }
};
