import borrow from "../models/borrow.js";
import book from "../models/book.js";

// User hanya lihat peminjaman sendiri
export const getMyBorrows = async (req, res) => {
  try {
    const data = await borrow
      .find({
        user: req.user._id,
        status: "dipinjam",
      })
      .populate("book", "title author")
      .sort({createdAt: -1});

    res.json(data);
  } catch (err) {
    res.status(500).json({message: "Gagal mengambil data peminjaman"});
  }
};

export const getBorrowHistory = async (req, res) => {
  try {
    const borrows = await borrow
      .find({status: "dikembalikan"})
      .populate("user", "name npm")
      .populate("book", "title")
      .sort({returnDate: -1});

    res.json(borrows);
  } catch (err) {
    res.status(500).json({message: "Gagal mengambil riwayat"});
  }
};

// User Kembalikan Buku
export const returnBook = async (req, res) => {
  try {
    const {borrowId} = req.params;

    const data = await borrow.findById(borrowId);
    if (!data) {
      return res.status(404).json({message: "Data peminjaman tidak ditemukan"});
    }

    // hanya pemilik data
    if (
      data.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({message: "Akses ditolak"});
    }

    // validasi status
    if (data.status !== "dipinjam") {
      return res.status(400).json({message: "Buku sudah dikembalikan"});
    }

    // update status peminjaman
    data.status = "dikembalikan";
    data.returnDate = new Date();
    await data.save();

    // tambah stok buku
    await book.findByIdAndUpdate(data.book, {
      $inc: {stock: 1},
    });

    res.json({message: "Buku berhasil dikembalikan"});
  } catch (err) {
    res.status(500).json({message: "Gagal mengembalikan buku"});
  }
};

// Admin Lihat Semua Peminjaman
export const getAllBorrows = async (req, res) => {
  try {
    const data = await borrow
      .find()
      .populate("book", "title")
      .populate("user", "name npm")
      .sort({createdAt: -1});

    res.json(data);
  } catch (err) {
    res.status(500).json({message: "Gagal mengambil semua data peminjaman"});
  }
};

// Delete
export const deleteBorrow = async (req, res) => {
  try {
    const {id} = req.params;

    console.log("DELETE ID:", id);

    const data = await borrow.findById(id);
    if (!data) {
      return res.status(404).json({message: "Data tidak ditemukan"});
    }

    if (data.status !== "dikembalikan") {
      return res.status(400).json({
        message: "Tidak bisa hapus, buku belum dikembalikan",
      });
    }

    await data.deleteOne();

    res.json({message: "Riwayat berhasil dihapus"});
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({message: "Gagal menghapus data"});
  }
};
