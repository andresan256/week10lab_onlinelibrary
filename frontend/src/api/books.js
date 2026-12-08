import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  timeout: 10000,
});

export function getBooks() {
  return api.get("/allbooks");
}

export function getBook(id) {
  return api.get(`/getbook/${encodeURIComponent(id)}`);
}

export function addBook(book) {
  return api.post("/addbooks", book);
}

export function updateBook(id, book) {
  return api.post(`/updatebook/${encodeURIComponent(id)}`, book);
}

export function deleteBook(id) {
  return api.post(`/deleteBook/${encodeURIComponent(id)}`);
}

export function getErrorMessage(error) {
  return (
    error.response?.data?.error ||
    error.response?.data?.details ||
    (typeof error.response?.data === "string" ? error.response.data : null) ||
    error.message ||
    "The request could not be completed."
  );
}
