// Logic is done here

const Book = require ("../models/Book")

//create BOOK
const createBook = async (req,res) => {
    try{
        const book = await Book.create(req.body)
        res.status(200).json(book)
    }catch(error){
        res.status(400).json({error:error.message})
    }
}
//get all books
const getAllBooks = async (req,res) =>{
    try{
        const books = await Book.find()
        res.send(books)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

//get book by id

const getBookById = async (req,res) => {
    try{
        const book = await Book.findById(req.params.id)
        if (!book) return res.status(404, "book not found")
        res.send(book)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

const deleteBook = async (req,res) => {
    try{
      const removeBook = await Book.findByIdAndDelete(req.params.id)
      res.json(`Book removed: ${removeBook.title}`)
    }catch(error){
        res.status(400).json({error:error.message})
    }
}


const updatedBook = async (req,res) => {
    try{
      const updateBook = await Book.findByIdAndUpdate(req.params.id, req.body, {new: true})
      if (!updateBook) return res.status(404, "book not found")
        res.json(updateBook)
       
    }catch(error){
        res.status(400).json({error:error.message})
    }
}

module.exports = {createBook, getBookById, getAllBooks, deleteBook, updatedBook}
