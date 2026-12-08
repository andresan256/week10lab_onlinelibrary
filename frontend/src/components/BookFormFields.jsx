const topics = [
  "Computer Science",
  "Programming",
  "Data Science",
  "AI",
  "Engineering",
];

const formats = ["Hard Copy", "Electronic Copy"];

export default function BookFormFields({ book, onChange, idPrefix }) {
  return (
    <>
      <div className="mb-3">
        <label className="form-label" htmlFor={`${idPrefix}-title`}>
          Book title
        </label>
        <input
          className="form-control"
          id={`${idPrefix}-title`}
          name="booktitle"
          type="text"
          value={book.booktitle}
          onChange={onChange}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor={`${idPrefix}-author`}>
          Author
        </label>
        <input
          className="form-control"
          id={`${idPrefix}-author`}
          name="author"
          type="text"
          value={book.author}
          onChange={onChange}
        />
      </div>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor={`${idPrefix}-topic`}>
            Topic
          </label>
          <select
            className="form-select"
            id={`${idPrefix}-topic`}
            name="Topic"
            value={book.Topic}
            onChange={onChange}
          >
            <option value="">Select a topic</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label" htmlFor={`${idPrefix}-year`}>
            Publication year
          </label>
          <input
            className="form-control"
            id={`${idPrefix}-year`}
            name="PubYear"
            type="number"
            min="1980"
            max="2025"
            value={book.PubYear}
            onChange={onChange}
          />
        </div>
      </div>
      <fieldset className="mb-4">
        <legend className="form-label fs-6">Format</legend>
        {formats.map((format) => (
          <div className="form-check form-check-inline" key={format}>
            <input
              className="form-check-input"
              id={`${idPrefix}-${format.replaceAll(" ", "-")}`}
              name="formate"
              type="radio"
              value={format}
              checked={book.formate === format}
              onChange={onChange}
            />
            <label
              className="form-check-label"
              htmlFor={`${idPrefix}-${format.replaceAll(" ", "-")}`}
            >
              {format}
            </label>
          </div>
        ))}
      </fieldset>
    </>
  );
}
