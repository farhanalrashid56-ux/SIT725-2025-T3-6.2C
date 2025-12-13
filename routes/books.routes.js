const express = require("express");
const router = express.Router();
const booksController = require("../controllers/books.controller");

// ✅ Routes only (no logic here)
router.get("/api/books", booksController.getAllBooks);
router.get("/api/books/:id", booksController.getBookById);

// ✅ Integrity check route required by task
router.get("/api/integrity-check42", (req, res) => res.status(204).send());

module.exports = router;
