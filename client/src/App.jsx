import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchBooks = () => {
    axios.get("http://localhost:5000/books")
      .then(res => setBooks(res.data));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addBook = () => {
    axios.post("http://localhost:5000/books", { title })
      .then(() => {
        setTitle("");
        fetchBooks();
      });
  };

  const deleteBook = (id) => {
    axios.delete(`http://localhost:5000/books/${id}`)
      .then(() => fetchBooks());
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>📚 Book Store</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter book name"
      />
      <button onClick={addBook}>Add</button>

      {books.map(book => (
        <div key={book.id}>
          <h3>
            {book.title}{" "}
            <button onClick={() => deleteBook(book.id)}>❌</button>
          </h3>
        </div>
      ))}
    </div>
  );
}

export default App;