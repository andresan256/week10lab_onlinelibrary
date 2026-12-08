import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  deleteBook,
  getBook,
  getErrorMessage,
} from "../api/books.js";

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBook() {
      setLoading(true);
      setError("");
      try {
        const response = await getBook(id);
        if (active) {
          setBook(response.data);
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

  async function handleDelete() {
    setDeleting(true);
    setError("");
    try {
      await deleteBook(id);
      navigate("/books", { state: { message: "Book deleted successfully." } });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      setDeleting(false);
    }
  }

  if (loading) {
    return <p role="status">Loading book…</p>;
  }

  return (
    <section className="form-card mx-auto">
      <h1 className="h3 mb-3">Delete book</h1>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {book ? (
        <>
          <p>
            Are you sure you want to delete <strong>{book.booktitle}</strong>?
          </p>
          <button
            className="btn btn-danger me-2"
            type="button"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting…" : "Delete book"}
          </button>
          <Link className="btn btn-outline-secondary" to="/books">
            Cancel
          </Link>
        </>
      ) : (
        <Link className="btn btn-outline-secondary" to="/books">
          Back to books
        </Link>
      )}
    </section>
  );
}
