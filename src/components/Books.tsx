import { useGetAllBooksQuery } from "@/store/api/apiSlice";
import type { Book } from "@/types/Book";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemTitle, ItemDescription, ItemActions } from "./ui/item";

type PooksProps = {
  onSelect: (book: Book) => void;
};

const Books = ({ onSelect }: PooksProps) => {
  const { data: books, error, isLoading } = useGetAllBooksQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading books</div>;

  return (
    <div className="flex flex-direction flex-wrap gap-4">
      {books?.map((book) => (
        <Item key={book.id} variant="outline" className="basis-full bg-blue-200 p-4">
          <ItemContent>
            <ItemTitle>{book.title}</ItemTitle>
            <ItemDescription>
              {book.author}
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm" onClick={() => onSelect(book)}>
              Select
            </Button>
          </ItemActions>
        </Item>
      ))}
    </div>
  );
};

export default Books;