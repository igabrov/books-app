const ColumnType = {
	DOLLAR_VALUE: 'DOLLAR_VALUE',
	PERCENT_VALUE: 'PERCENT_VALUE',
	PERCENT_VALUE_FLOAT: 'PERCENT_VALUE_FLOAT',
	DATE_DD_MM_YYYY: 'DATE_DD_MM_YYYY',
	NUMBER_VALUE: 'NUMBER_VALUE',
    STRING_AUTO: 'STRING_AUTO'
} as const;

export type ColumnType = keyof typeof ColumnType;
export default ColumnType;