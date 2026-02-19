import ColumnObjectType, { type ColumnType } from './types/ColumnType';

interface TableCellProps {
    item: string;
    type: ColumnType;
    className?: string;
}

const renderCell = (type: ColumnType, value: string, className?: string) => {
    switch (type) {
        case ColumnObjectType.STRING_AUTO:
            return <div className={className}>{value}</div>;
        case ColumnObjectType.DATE_DD_MM_YYYY:
            return <div className={className}>{value}</div>;
        case ColumnObjectType.DOLLAR_VALUE:
            return <div className={className}>${value}</div>;
        // All other types can be rendered as string for now, can be extended in the future    
        default:
            return <div className={className}>{value}</div>;
    }
};

function TableCell({ item, type, className }: TableCellProps) {
    return (
        <>
            {renderCell(type, item, className)}
        </>
    );
};

export default TableCell;