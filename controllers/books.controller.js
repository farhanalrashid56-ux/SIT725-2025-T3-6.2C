const bookService = require("../services/books.service");


async function getAllBooks(req, res) {
  try {
    const books = await bookService.getAllBooks();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

async function getBookById(req, res) {
  try {
    const book = await bookService.getBookById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = { getAllBooks, getBookById };
