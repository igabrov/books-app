import { bookColumns } from "@/components/books/bookColumns";
import DataTable from "@/components/table/DataTable";
import { useGetAllBooksQuery } from "@/store/api/apiSlice";

const HomePage = () => {
  const { data: books, error, isLoading } = useGetAllBooksQuery();
  const config = {
    columns: bookColumns
  }

  if (isLoading || !books) return <div>Loading...</div>;
  if (error) return <div>Error loading books</div>;
  return (
    <div className="container mx-auto py-10">
      <div className="mb-2">Books</div>
      <DataTable config={config} data={books} />
    </div>
  )
}

export default HomePage;