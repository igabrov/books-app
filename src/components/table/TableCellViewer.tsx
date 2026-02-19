import ColumnObjectType, { type ColumnType } from './types/ColumnType';

interface TableCellViewerProps {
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

function TableCellViewer({ item, type, className }: TableCellViewerProps) {
    return (
        <>
            {renderCell(type, item, className)}
        </>
    );
};

export default TableCellViewer;