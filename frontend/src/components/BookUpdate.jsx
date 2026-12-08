import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  getBook,
  getErrorMessage,
  updateBook,
} from "../api/books.js";
import BookFormFields from "./BookFormFields.jsx";

const emptyBook = {
  booktitle: "",
  PubYear: 1990,
  author: "",
  Topic: "",
  formate: "",
};

export default function BookUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(emptyBook);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBook() {
      setLoading(true);
      setError("");
      try {
        const response = await getBook(id);
        if (active) {
          setBook({ ...emptyBook, ...response.data });
        }
      } catch (requestError) {
        if (active) {
          setError(getErrorMessage(requestError));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadBook();
    return () => {
      active = false;
    };
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;
    setBook((current) => ({
      ...current,
      [name]: name === "PubYear" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await updateBook(id, {
        booktitle: book.booktitle,
        PubYear: book.PubYear,
        author: book.author,
        Topic: book.Topic,
        formate: book.formate,
      });
      navigate("/books", { state: { message: "Book updated successfully." } });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p role="status">Loading book…</p>;
  }

  return (
    <section className="form-card mx-auto">
      <h1 className="h3 mb-1">Edit book</h1>
      <p className="text-secondary mb-4">{book.booktitle || `Book ${id}`}</p>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {error && !book._id ? (
        <Link className="btn btn-outline-secondary" to="/books">
          Back to books
        </Link>
      ) : (
        <form onSubmit={handleSubmit}>
          <BookFormFields
            book={book}
            onChange={handleChange}
            idPrefix="edit"
          />
          <button className="btn btn-primary me-2" type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save changes"}
          </button>
          <Link className="btn btn-outline-secondary" to="/books">
            Cancel
          </Link>
        </form>
      )}
    </section>
  );
}
