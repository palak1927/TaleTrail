import React, { useState } from "react";
import "./App.css";
import booksData from "./data";
import BookSlider from "./BookSlider";
import ReviewModal from "./ReviewModal";

function App() {
  const [genre, setGenre] = useState("All");
  const [books, setBooks] = useState(booksData); // mutable books
  const [selectedBook, setSelectedBook] = useState(null);

  const filteredBooks =
    genre === "All" ? books : books.filter((book) => book.genre === genre);

  const genres = ["All", ...new Set(books.map((book) => book.genre))];

  const closeModal = () => setSelectedBook(null);

  const handleAddReview = (title, reviewText, rating) => {
    const updatedBooks = books.map((book) => {
      if (book.title === title) {
        const updatedReview = Array.isArray(book.review)
          ? [...book.review, `${reviewText} (⭐${rating})`]
          : [`${reviewText} (⭐${rating})`];
        return { ...book, review: updatedReview };
      }
      return book;
    });

    setBooks(updatedBooks);

    const updatedSelectedBook = updatedBooks.find((b) => b.title === title);
    setSelectedBook(updatedSelectedBook);
  };

  return (
    <div className="app">
      <header
  className="header"
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "20px",
  }}
>
  <img
    src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
    alt="logo"
    className="logo"
    style={{ width: "60px", height: "60px", marginBottom: "8px" }}
  />

  <h1
    style={{
      fontFamily: "'Cinzel Decorative', cursive",
      fontWeight: "700",
      fontSize: "2.8rem",
      letterSpacing: "2px",
      margin: "0",
    }}
  >
    TaleTrail
  </h1>

  <p
    style={{
      fontFamily: "'Playfair Display', serif",
      fontSize: "1.2rem",
      color: "#555",
      fontStyle: "italic",
      marginTop: "8px",
      textAlign: "center",
    }}
  >
    Discover books and read genuine user reviews — all in one place.
  </p>
</header>


      <div
        className="filter"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          margin: "20px",
        }}
      >
        <label htmlFor="genre">Pick your genre:</label>
        <select
          id="genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <BookSlider books={filteredBooks} onBookClick={setSelectedBook} />

      {selectedBook && (
        <ReviewModal
          book={selectedBook}
          onClose={closeModal}
          onAddReview={handleAddReview}
        />
      )}
    </div>
  );
}

export default App;
