const Book = require("../models/book.model");

async function getAllBooks() {

  return Book.find({}, { _id: 0 }).sort({ id: 1 });
}

async function getBookById(id) {
  return Book.findOne({ id }, { _id: 0 });
}

module.exports = { getAllBooks, getBookById };
