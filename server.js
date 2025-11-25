const express = require('express')
const dotenv = require("dotenv")

const {connectDB} = require('./db/connection')
const {Book} = require("./models/Book");
const { createBook } = require('./controllers/bookController');
const bookRoute = require("./routes/bookRoutes")
const morgan =  require("morgan")
const app = express();
dotenv.config()
connectDB();
app.use(express.json())
app.use(morgan("dev"))

const PORT = 4000


app.get('/', (req,res) => {
    res.send("Welcome to my Book Store!!!");
})

app.use("/books", bookRoute)

app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`);
    
})