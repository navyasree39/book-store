const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Fake database (temporary)
let books = [
  { id: 1, title: "Harry Potter" },
  { id: 2, title: "The Alchemist" }
];

// Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Add book
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  books = books.filter(book => book.id !== id);
  res.json({ message: "Book deleted" });
});







app.post("/books", (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title
  };
  books.push(newBook);
  res.json(newBook);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});