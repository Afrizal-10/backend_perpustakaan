import rating from "../models/rating.js";
import book from "../models/book.js";

// Create Dan Update Rating
export const addOrUpdateRating = async (req, res) => {
  try {
    const userId = req.user._id;
    const {bookId, star, comment} = req.body;

    if (!bookId || !star) {
      return res.status(400).json({message: "bookId dan star wajib diisi"});
    }

    if (star < 1 || star > 5) {
      return res.status(400).json({message: "Rating 1 - 5"});
    }

    const bookData = await book.findById(bookId);
    if (!bookData) {
      return res.status(404).json({message: "Buku tidak ditemukan"});
    }

    let ratingData = await rating.findOne({
      user: userId,
      book: bookId,
    });

    if (ratingData) {
      ratingData.star = star;
      ratingData.comment = comment;
      await ratingData.save();
    } else {
      await rating.create({
        user: userId,
        book: bookId,
        star,
        comment,
      });
    }

    // hitung ulang rating buku
    const ratings = await rating.find({book: bookId});
    const totalStar = ratings.reduce((sum, r) => sum + r.star, 0);

    bookData.averageRating = Number((totalStar / ratings.length).toFixed(1));
    bookData.totalRating = ratings.length;
    await bookData.save();

    res.json({
      message: "Rating berhasil disimpan",
      averageRating: bookData.averageRating,
      totalRating: bookData.totalRating,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({message: "Server error"});
  }
};

// Get Semua Rating Per Buku
export const getRatingsByBook = async (req, res) => {
  const ratings = await rating
    .find({book: req.params.bookId})
    .populate("user", "name")
    .sort({createdAt: -1});

  res.json(ratings);
};

// Get Rating User Untuk Buku Tertentu
export const getUserRatingByBook = async (req, res) => {
  const ratingData = await rating.findOne({
    user: req.user._id,
    book: req.params.bookId,
  });

  res.json(ratingData);
};
