import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});

export const getBooks = () => API.get("/books");

export const addBook = (data) => API.post("/books", data);

export const updateBook = (id, data) =>
  API.put(`/books/${id}`, data);

export const deleteBook = (id) =>
  API.delete(`/books/${id}`);
