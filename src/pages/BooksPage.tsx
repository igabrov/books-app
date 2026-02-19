import BookDetails from "@/components/BookDetails";
import Books from "@/components/Books";
import type { Book } from "@/types/Book";
import { useState } from "react";

const BooksPage = () => {
    const [selectedBook, setSelectedBook] = useState<Book | null>(null);
      const unselectBook = () => {
        setSelectedBook(null);
      }
      
  return <div className="grid grid-cols-2 gap-2">
      <Books onSelect={setSelectedBook} />
      {selectedBook && (
        <BookDetails book={selectedBook} onUnselect={unselectBook} />
      )}
    </div>;
}

export default BooksPage;