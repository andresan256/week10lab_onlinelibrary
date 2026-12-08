import { useState } from "react";
import { Link } from "react-router-dom";
import { addBook, getErrorMessage } from "../api/books.js";
import BookFormFields from "./BookFormFields.jsx";

const emptyBook = {
  booktitle: "",
  PubYear: 1990,
  author: "",
  Topic: "",
  formate: "",
};

export default function AddBook() {
  const [book, setBook] = useState(emptyBook);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setBook((current) => ({
      ...current,
      [name]: name === "PubYear" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await addBook(book);
      setBook(emptyBook);
      setSuccess("Book added successfully.");
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="form-card mx-auto">
      <h1 className="h3 mb-1">Add a book</h1>
      <p className="text-secondary mb-4">Enter the book details below.</p>
      {success && (
        <div className="alert alert-success" role="status">
          {success} <Link to="/books">View all books</Link>
        </div>
      )}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <BookFormFields book={book} onChange={handleChange} idPrefix="add" />
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Adding…" : "Add book"}
        </button>
      </form>
    </section>
  );
}
