export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="card">
      <h4>{book.title}</h4>
      <p>Author: {book.author}</p>
      <p>Category: {book.category}</p>
      <p>Price: ₹{book.price}</p>

      <span className={book.status === "Available" ? "green" : "red"}>
        {book.status}
      </span>

      <div className="actions">
        <button onClick={() => onEdit(book)}>Edit</button>
        <button onClick={() => onDelete(book.id)}>Delete</button>
      </div>
    </div>
  );
}
