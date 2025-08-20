import React, { useState } from "react";
import "./ReviewModal.css";

function ReviewModal({ book, onClose, onAddReview }) {
  const [newReview, setNewReview] = useState("");
  const [newRating, setNewRating] = useState("5");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newReview.trim()) {
      onAddReview(book.title, newReview, parseInt(newRating));
      setNewReview("");
      setNewRating("5");
    }
  };

  if (!book) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{book.title} — Reviews</h2>

        <ul>
          {Array.isArray(book.review) && book.review.length > 0 ? (
            book.review.map((rev, idx) => (
              <li key={idx}>“{rev}”</li>
            ))
          ) : (
            <li style={{ color: "#777", fontStyle: "italic" }}>No reviews yet.</li>
          )}
        </ul>

        <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
          <textarea
            placeholder="Write your review..."
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            rows={3}
            style={{
              width: "100%",
              borderRadius: "6px",
              padding: "8px",
              marginBottom: "10px",
              resize: "vertical",
            }}
            required
          ></textarea>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <label htmlFor="rating">Rating:</label>
            <select
              id="rating"
              value={newRating}
              onChange={(e) => setNewRating(e.target.value)}
            >
              {[1, 2, 3, 4, 5].map((r) => (
                <option key={r} value={r}>
                  {r} ★
                </option>
              ))}
            </select>
            <button type="submit" className="close-btn" style={{ backgroundColor: "#4CAF50" }}>
              Submit
            </button>
          </div>
        </form>

        <button className="close-btn" onClick={onClose} style={{ marginTop: "20px" }}>
          Close
        </button>
      </div>
    </div>
  );
}

export default ReviewModal;
