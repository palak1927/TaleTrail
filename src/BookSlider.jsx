import React from "react";
import "./BookSlider.css";

function BookSlider({ books, onBookClick }) {
  return (
    <div className="book-slider">
      {books.map((book, index) => (
        <div
          className="book-card"
          key={index}
          onClick={() => {
            console.log("Card clicked:", book.title);  // Add this line
            onBookClick(book);
          }}
          //onClick={() => onBookClick(book)}
          style={{ cursor: "pointer" }}
        >
          <img src={book.image} alt={book.title} />
          <h3>{book.title}</h3>
          <p className="author"><strong>Author:</strong> {book.author}</p>
          <p className="genre"><strong>Genre:</strong> {book.genre}</p>
          <p className="rating">⭐ {book.rating}</p>
          <p className="review">“{Array.isArray(book.review) ? book.review[0] : book.review}”</p>
        </div>
      ))}
    </div>
  );
}

export default BookSlider;
