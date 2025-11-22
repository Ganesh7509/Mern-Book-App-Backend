const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema(
  {
    bookName: String,
    bookTitle: String,
    author: String,
    price: Number,
    publishDate: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", BookSchema);
