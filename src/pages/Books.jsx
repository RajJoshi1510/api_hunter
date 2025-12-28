import { useEffect, useState, useCallback } from "react";
import { getBooks, addBook, deleteBook, updateBook } from "../api/api";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getBooks();
      // Safe data handling
      const booksData = response?.data || response || [];
      setBooks(Array.isArray(booksData) ? booksData : []);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to fetch books. Please try again.");
      setBooks([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSubmit = async (data) => {
    setError(null);
    try {
      if (editBook && editBook.id) {
        await updateBook(editBook.id, data);
        setEditBook(null);
      } else {
        await addBook(data);
      }
      fetchBooks();
    } catch (err) {
      console.error("Submit error:", err);
      setError(`Failed to ${editBook ? 'update' : 'add'} book. Please try again.`);
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    
    if (!window.confirm("Are you sure you want to delete this book?")) {
      return;
    }
    
    setError(null);
    try {
      await deleteBook(id);
      fetchBooks();
    } catch (err) {
      console.error("Delete error:", err);
      setError("Failed to delete book. Please try again.");
    }
  };

  const handleCancelEdit = () => {
    setEditBook(null);
  };

  return (
    <div className="page" style={{ padding: "20px" }}>
      {error && (
        <div style={{ 
          color: "red", 
          backgroundColor: "#ffe6e6",
          padding: "10px",
          borderRadius: "4px",
          marginBottom: "1rem"
        }}>
          {error}
        </div>
      )}
      
      {loading && <div>Loading books...</div>}
      
      <BookForm 
        onSubmit={handleSubmit} 
        editData={editBook}
        onCancel={handleCancelEdit}
      />
      
      {!loading && (
        <BookList
          books={books}
          onEdit={setEditBook}
          onDelete={handleDelete}
        />
      )}
      
      {!loading && books.length === 0 && !error && (
        <div style={{ textAlign: "center", marginTop: "2rem", color: "#666" }}>
          No books found. Add your first book!
        </div>
      )}
    </div>
  );
}