# Online Library Frontend

## Run locally

From this directory, install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

The app expects the backend at `http://localhost:5000` by default. To use a
different backend URL, set `VITE_API_URL` in a local `.env` file.

Start the separate backend and its MongoDB connection before using the
add, list, edit, or delete pages.

## API contract

The frontend uses the routes implemented by the backend:

- `GET /allbooks`
- `GET /getbook/:id`
- `POST /addbooks`
- `POST /updatebook/:id`
- `POST /deleteBook/:id`

Book documents use `_id`, `booktitle`, `PubYear`, `author`, `Topic`, and
`formate`.
