import BookCard from "./BookCard";

export default function BookList({ books, onEdit, onDelete }) {
  return (
    <div className="grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
