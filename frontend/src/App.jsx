import { Link, Route, Routes } from "react-router-dom";
import AddBook from "./components/AddBook.jsx";
import BookUpdate from "./components/BookUpdate.jsx";
import DeleteBook from "./components/Delete_Book.jsx";
import FncDisplayBooks from "./components/DsplyBk_fncCompt.jsx";

function NotFound() {
  return (
    <section className="text-center py-5">
      <h1 className="h3">Page not found</h1>
      <p className="text-secondary">The page you requested does not exist.</p>
      <Link className="btn btn-primary" to="/books">
        Browse books
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <>
      <nav className="navbar navbar-expand-md navbar-dark bg-primary shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-semibold" to="/">
            Online Library
          </Link>
          <div className="navbar-nav flex-row gap-3">
            <Link className="nav-link" to="/">
              Add a book
            </Link>
            <Link className="nav-link" to="/books">
              All books
            </Link>
          </div>
        </div>
      </nav>
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<AddBook />} />
          <Route path="/books" element={<FncDisplayBooks />} />
          <Route path="/edit/:id" element={<BookUpdate />} />
          <Route path="/delete/:id" element={<DeleteBook />} />
          <Route path="/Delete/:id" element={<DeleteBook />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-top py-3 text-center text-secondary small">
        CN5006 Online Library
      </footer>
    </>
  );
}
