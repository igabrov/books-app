// import Books from "./components/Books"
// import { useState } from "react";
// import type { Book } from "./types/Book";
// import BookDetails from "./components/BookDetails";
import AppRouter from "./AppRoute";


function App() {
  // const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  // const unselectBook = () => {
  //   setSelectedBook(null);
  // }

  return <AppRouter />;
  // return (
  //   <div className="grid grid-cols-2 gap-2">
  //     <Books onSelect={setSelectedBook} />
  //     {selectedBook && (
  //       <BookDetails book={selectedBook} onUnselect={unselectBook} />
  //     )}
  //   </div>
  // )
}

export default App