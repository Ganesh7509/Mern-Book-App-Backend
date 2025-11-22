const express = require("express");
const {
  handlerBookStoreController,
  handlerGetAllBooks,
  handlerDeleteBook,
  handlerUpdateBook,
} = require("../controller/book.controller");

const router = express.Router();

router.post("/add-book", handlerBookStoreController);
router.get("/books", handlerGetAllBooks);
router.delete("/delete/:id", handlerDeleteBook);
router.put("/update/:id", handlerUpdateBook);

module.exports = router;
