import user from "../models/user.js";
import book from "../models/book.js";
import borrow from "../models/borrow.js";

// ===============================
// DASHBOARD STAT CARD
// ===============================
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await user.countDocuments();
    const totalBooks = await book.countDocuments();
    const activeBorrowsCount = await borrow.countDocuments({
      status: "dipinjam",
    });

    res.json({
      totalUsers,
      totalBooks,
      activeBorrowsCount,
    });
  } catch (error) {
    res.status(500).json({
      message: "Gagal mengambil dashboard stats",
    });
  }
};

// ===============================
// LIST BUKU SEDANG DIPINJAM
// ===============================
export const getActiveBorrows = async (req, res) => {
  try {
    const borrows = await borrow
      .find({status: "dipinjam"})
      .populate("user", "name email")
      .populate("book", "title")
      .sort({createdAt: -1});

    res.json(borrows);
  } catch (error) {
    res.status(500).json({
      message: "Gagal mengambil data peminjaman",
    });
  }
};
