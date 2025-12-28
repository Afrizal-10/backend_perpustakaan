import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const {name, npm, fakultas, prodi, phone, email, password} = req.body;

    // Validasi manual
    if (!name || !npm || !fakultas || !prodi || !phone || !email || !password) {
      return res.status(400).json({message: "Semua field wajib diisi"});
    }

    // Cek email sudah terdaftar
    const exist = await User.findOne({email});
    if (exist) return res.status(400).json({message: "Email sudah digunakan"});

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Simpan user
    const user = await User.create({
      name,
      npm,
      fakultas,
      prodi,
      phone,
      email,
      password: hashed,
      role: "user",
    });

    res.json({
      message: "Register success",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        npm: user.npm,
        fakultas: user.fakultas,
        prodi: user.prodi,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({message: "Gagal registrasi"});
  }
};

export const login = async (req, res) => {
  const {email, password} = req.body;

  const user = await User.findOne({email});
  if (!user) return res.status(400).json({message: "Invalid email"});

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({message: "Kata sandi salah"});

  const token = jwt.sign(
    {id: user._id, role: user.role},
    process.env.JWT_SECRET,
    {expiresIn: "7d"}
  );

  res.json({message: "Login success", token, user});
};
