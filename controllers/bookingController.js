import Booking from "../models/booking.js";
import Borrow from "../models/borrow.js";
import Book from "../models/book.js";

// User Create Booking
export const createBooking = async (req, res) => {
  try {
    const {bookId} = req.params;
    const {startDate, duration, note} = req.body;

    if (!startDate || !duration) {
      return res.status(400).json({
        message: "Tanggal pinjam dan durasi wajib diisi",
      });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({message: "Book tidak ditemukan"});
    }

    if (book.stock <= 0) {
      return res.status(400).json({message: "Stock habis"});
    }

    // Cegah booking ganda (yang masih aktif)
    const existing = await Booking.findOne({
      user: req.user._id,
      book: bookId,
      status: "pending",
    });

    if (existing) {
      return res.status(400).json({
        message: "Buku ini sudah kamu booking",
      });
    }

    const booking = await Booking.create({
      user: req.user._id,
      book: bookId,
      startDate,
      duration,
      note,
      status: "pending",
    });

    res.status(201).json({
      message: "Booking berhasil dibuat",
      booking,
    });
  } catch (error) {
    console.error("Create booking error:", error);
    res.status(500).json({message: "Gagal membuat booking"});
  }
};

// User Get My Booking
export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({user: req.user._id})
      .populate("book")
      .sort({createdAt: -1});

    res.json(bookings);
  } catch (error) {
    res.status(500).json({message: "Gagal mengambil data booking"});
  }
};

// User Admin Get Booking Detail
export const getBookingById = async (req, res) => {
  try {
    const {id} = req.params;

    const booking = await Booking.findById(id)
      .populate("book")
      .populate("user", "name email");

    if (!booking) {
      return res.status(404).json({
        message: "Booking tidak ditemukan",
      });
    }

    // User hanya boleh lihat booking miliknya
    if (
      req.user.role === "user" &&
      booking.user._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({message: "Akses ditolak"});
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({
      message: "Gagal mengambil detail booking",
    });
  }
};

// Admin Approve Booking
export const approveBooking = async (req, res) => {
  try {
    const {id} = req.params;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({message: "Booking tidak ditemukan"});
    }

    if (booking.status !== "pending") {
      return res.status(400).json({
        message: "Booking sudah diproses",
      });
    }

    const book = await Book.findById(booking.book);
    if (!book || book.stock <= 0) {
      return res.status(400).json({message: "Stock habis"});
    }

    // Buat data peminjaman
    const borrow = await Borrow.create({
      user: booking.user,
      book: booking.book,
      startDate: booking.startDate,
      duration: booking.duration,
      status: "dipinjam",
    });

    // Update booking
    booking.status = "approved";
    booking.borrow = borrow._id;
    await booking.save();

    // Kurangi stok buku
    book.stock -= 1;
    await book.save();

    res.json({
      message: "Booking disetujui",
      borrow,
    });
  } catch (error) {
    console.error("Approve booking error:", error);
    res.status(500).json({message: "Gagal menyetujui booking"});
  }
};

// Admin Get All Booking
export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate("book")
    .populate("user", "name email")
    .sort({createdAt: -1});

  res.json(bookings);
};

// Admin Rejected Booking
export const rejectBooking = async (req, res) => {
  try {
    const {id} = req.params;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({message: "Booking tidak ditemukan"});
    }

    if (booking.status !== "booking") {
      return res.status(400).json({
        message: "Booking sudah diproses",
      });
    }

    booking.status = "rejected";
    await booking.save();

    res.json({message: "Booking ditolak"});
  } catch (error) {
    res.status(500).json({message: "Gagal menolak booking"});
  }
};

// Delete
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({message: "Booking tidak ditemukan"});
    }

    await booking.deleteOne();

    res.json({message: "Booking berhasil dihapus"});
  } catch (error) {
    res.status(500).json({message: "Gagal menghapus booking"});
  }
};
