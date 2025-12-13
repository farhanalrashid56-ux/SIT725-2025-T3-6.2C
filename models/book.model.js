const mongoose = require("mongoose");
const { Decimal128 } = mongoose.Schema.Types;

const BookSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    year: { type: Number, required: true },
    genre: { type: String, required: true },
    summary: { type: String, required: true },
    priceAUD: { type: Decimal128, required: true }
  },
  { versionKey: false }
);

module.exports = mongoose.model("Book", BookSchema);
