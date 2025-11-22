const Book = require("../model/book.model.js");

// Add book
const handlerBookStoreController = async (req, res) => {
  try {
    const { bookName, bookTitle, author, price, publishDate } = req.body;

    if (!bookName || !bookTitle || !author || !price || !publishDate) {
      return res
        .status(400)
        .json({ Message: "All fields are required", Success: false });
    }

    const bookAdd = await Book.create(req.body);

    return res.status(201).json({
      Message: "Book added successfully!",
      Success: true,
      data: bookAdd,
    });
  } catch (error) {
    return res.status(500).json({ Message: error.message, Success: false });
  }
};

// Get all books
const handlerGetAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    return res.status(200).json(books); // frontend expects array
  } catch (error) {
    return res.status(500).json({ Message: error.message, Success: false });
  }
};

// Delete book
const handlerDeleteBook = async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    return res.json({ Message: "Book deleted", Success: true });
  } catch (error) {
    return res.status(500).json({ Message: error.message, Success: false });
  }
};

// Update book
const handlerUpdateBook = async (req, res) => {
  try {
    await Book.findByIdAndUpdate(req.params.id, req.body);
    return res.json({ Message: "Book updated", Success: true });
  } catch (error) {
    return res.status(500).json({ Message: error.message, Success: false });
  }
};

module.exports = {
  handlerBookStoreController,
  handlerGetAllBooks,
  handlerDeleteBook,
  handlerUpdateBook,
};
