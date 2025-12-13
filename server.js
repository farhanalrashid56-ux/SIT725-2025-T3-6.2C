const express = require("express");
const mongoose = require("mongoose");

const app = express();

const MONGO_URI = "mongodb://127.0.0.1:27017/sit725_books_db";

app.use(express.static("public"));

const bookRoutes = require("./routes/books.routes");
app.use(bookRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB:", MONGO_URI);
    const PORT = 3000;
    app.listen(PORT, () => console.log(`Server running http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
