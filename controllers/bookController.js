import Book from "../models/book.js";

// CREATE
export const createBook = async (req, res) => {
  try {
    const {title, author, description, stock} = req.body;
    const coverUrl = req.file ? req.file.path : null;

    const newBook = await Book.create({
      title,
      author,
      description,
      stock,
      coverUrl,
    });

    res.status(201).json(newBook);
  } catch (error) {
    console.error("Create book ERROR:", error);
    res.status(500).json({message: "Failed to create book"});
  }
};

// READ ALL
export const getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({createdAt: -1});
    res.json(books);
  } catch (error) {
    res.status(500).json({message: "Gagal mengambil data buku"});
  }
};

// READ BY ID
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({message: "Buku tidak ditemukan"});
    }

    res.json(book);
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Gagal mengambil detail buku"});
  }
};

// UPDATE
export const updateBook = async (req, res) => {
  try {
    const {title, author, description, stock} = req.body;
    const coverUrl = req.file ? req.file.path : undefined;

    const updateData = {title, author, description, stock};
    if (coverUrl) updateData.coverUrl = coverUrl;

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      updateData,
      {new: true}
    );

    if (!updatedBook) {
      return res.status(404).json({message: "Buku tidak ditemukan"});
    }

    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({message: "Gagal mengupdate buku"});
  }
};

// DELETE
export const deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({message: "Buku tidak ditemukan"});
    }

    res.json({message: "Book deleted"});
  } catch (error) {
    res.status(500).json({message: "Gagal menghapus buku"});
  }
};

// COUNT
export const getBooksCount = async (req, res) => {
  try {
    const total = await Book.countDocuments();
    res.json({total});
  } catch (error) {
    res.status(500).json({message: "Gagal mengambil total buku"});
  }
};
