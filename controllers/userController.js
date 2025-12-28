import User from "../models/user.js";

// GET semua user (kecuali password)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({message: "Gagal mengambil data user"});
  }
};

// GET total user
export const getusersCount = async (req, res) => {
  try {
    const total = await User.countDocuments();
    res.json({total});
  } catch (error) {
    res.status(500).json({message: "Gagal mengambil total user"});
  }
};

// GET user by ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) return res.status(404).json({message: "User tidak ditemukan"});

    res.json(user);
  } catch (error) {
    res.status(500).json({message: "Gagal mengambil user"});
  }
};

// UPDATE user
export const updateUser = async (req, res) => {
  try {
    const {name, npm, fakultas, prodi, phone, email, role} = req.body;

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      {name, npm, fakultas, prodi, phone, email, role},
      {new: true}
    ).select("-password");

    if (!updated)
      return res.status(404).json({message: "User tidak ditemukan"});

    res.json(updated);
  } catch (error) {
    res.status(500).json({message: "Gagal update user"});
  }
};

// DELETE user
export const deleteUser = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({message: "User tidak ditemukan"});
    }

    res.json({message: "User berhasil dihapus"});
  } catch (error) {
    res.status(500).json({message: "Gagal menghapus user"});
  }
};

export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({message: "User tidak ditemukan"});
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({message: "Gagal mengambil profile"});
  }
};
