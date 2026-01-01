import type { Book } from "../db/schema";
import { formatCents } from "../util/money";

export function BookCard({ book, onBorrow }: { book: Book; onBorrow?: () => void }) {
  return (
    <article className="book">
      <h3>{book.title}</h3>
      <p className="author">{book.author}</p>
      {book.isbn && <p className="isbn">ISBN {book.isbn}</p>}
      <p className="replacement">Replacement cost {formatCents(book.replacementCents)}</p>
      {onBorrow && (
        <button type="button" onClick={onBorrow}>
          Borrow
        </button>
      )}
    </article>
  );
}
