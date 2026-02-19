import type { Column } from "../table/types/Column";

export const bookColumns: Column[] = [
    {
        column: 'title',
        header: 'Title',
        columnType: 'STRING_AUTO'
    },
    {
        column: 'author',
        header: 'Author',
        columnType: 'STRING_AUTO'
    },
    {
        column: 'publisher',
        header: 'Publisher',
        columnType: 'STRING_AUTO'
    },
    {
        column: 'publishedDate',
        header: 'Published Date',
        columnType: 'DATE_DD_MM_YYYY'
    },
    {
        column: 'price',
        header: 'Price',
        columnType: 'DOLLAR_VALUE'
    },
]