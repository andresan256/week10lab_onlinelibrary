import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getBooks, getErrorMessage } from "../api/books.js";
import DisplayData from "./DisplayData.jsx";

export default function FncDisplayBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();

  useEffect(() => {
    let active = true;

    async function loadBooks() {
      setLoading(true);
      setError("");
      try {
        const response = await getBooks();
        if (active) {
          setBooks(response.data);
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

    loadBooks();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <div>
          <h1 className="h3 mb-1">All books</h1>
          <p className="text-secondary mb-0">
            Browse and manage books in the library.
          </p>
        </div>
        <Link className="btn btn-primary" to="/">
          Add a book
        </Link>
      </div>
      {location.state?.message && (
        <div className="alert alert-success" role="status">
          {location.state.message}
        </div>
      )}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {loading ? (
        <p role="status">Loading books…</p>
      ) : (
        !error && <DisplayData Books={books} />
      )}
    </section>
  );
}
