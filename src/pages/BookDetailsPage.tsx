import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

import type { Book } from "@/types/Book";

type BookDetailsPageProps = {
    book: Book;
    onUnselect: () => void;
};

const BookDetailsPage = ({ book, onUnselect }: BookDetailsPageProps) => {
    return (
        <Card className="w-full bg-green-200 p-4">
            <CardHeader>
                <CardTitle>Book Details</CardTitle>
                <CardDescription>{book.title}</CardDescription>
            </CardHeader>
            <CardContent>
                <p>Title: {book.title}</p>
                <p>Author: {book.author}</p>
            </CardContent>
            <CardFooter>
                <Button variant="outline" size="sm" onClick={() => onUnselect()}>
                    Unselect
                </Button>
            </CardFooter>
        </Card>
    );
};

export default BookDetailsPage