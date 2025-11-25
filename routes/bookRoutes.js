const express = require('express')
const {createBook, getAllBooks, getBookById, deleteBook, updatedBook} = require("../controllers/bookController")

const router = express.Router()

router.post("/", createBook)

router.get("/", getAllBooks )

router.get("/:id", getBookById)

router.delete("/:id", deleteBook)

router.put("/:id", updatedBook)

module.exports = router