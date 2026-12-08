import { Link } from "react-router-dom";

export default function DisplayData({ Books }) {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th scope="col">Book title</th>
            <th scope="col">Year</th>
            <th scope="col">Author</th>
            <th scope="col">Topic</th>
            <th scope="col">Format</th>
            <th scope="col">
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {Books.length === 0 ? (
            <tr>
              <td className="text-center text-secondary py-4" colSpan="6">
                No books found.
              </td>
            </tr>
          ) : (
            Books.map((book) => (
              <tr key={book._id}>
                <td>{book.booktitle}</td>
                <td>{book.PubYear}</td>
                <td>{book.author}</td>
                <td>{book.Topic}</td>
                <td>{book.formate}</td>
                <td className="text-nowrap">
                  <Link
                    className="btn btn-sm btn-outline-primary me-2"
                    to={`/edit/${book._id}`}
                  >
                    Edit
                  </Link>
                  <Link
                    className="btn btn-sm btn-outline-danger"
                    to={`/delete/${book._id}`}
                  >
                    Delete
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
