// src/services/api.ts
import type { Book } from '@/types/Book';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
//import type { Book } from '../../types/Book'; // Define your own types/interfaces

export const apiSlice = createApi({
  reducerPath: 'api', // Unique key for the Redux store
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000' }), // Example base URL
  endpoints: (builder) => ({
    getAllBooks: builder.query<Book[], void>({
      query: () => '/api/books',
    }),
  }),
});

// Export auto-generated hooks for use in components
export const { useGetAllBooksQuery } = apiSlice;
