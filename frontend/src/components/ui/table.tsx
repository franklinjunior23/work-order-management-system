import type { ReactNode } from "react";
import { SkeletonRow } from "./table-skeleton";

interface TableProps {
  children: ReactNode;
  className?: string;
}

interface TableHeaderProps {
  children: ReactNode;
}

interface TableBodyProps {
  children: ReactNode;
}

interface TableRowProps {
  children: ReactNode;
  className?: string;
}

interface TableHeadProps {
  children: ReactNode;
  className?: string;
}

interface TableCellProps {
  children: ReactNode;
  className?: string;
  colSpan?: number;
}

export const Table = ({ children, className = "" }: TableProps) => (
  <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm pb-2">
    <table className={`w-full min-w-max ${className}`}>{children}</table>
  </div>
);

export const TableHeader = ({ children }: TableHeaderProps) => (
  <thead className="bg-gray-200 border-b border-gray-200">{children}</thead>
);

export const TableBody = ({ children }: TableBodyProps) => (
  <tbody className="divide-y divide-gray-200 bg-white">{children}</tbody>
);

export const TableRow = ({ children, className = "" }: TableRowProps) => (
  <tr className={`hover:bg-gray-50 transition-colors ${className}`}>
    {children}
  </tr>
);

export const TableHead = ({ children, className = "" }: TableHeadProps) => (
  <th
    className={`px-3 py-1.5 text-left text-sm font-medium text-gray-500 capitalize tracking-wide ${className}`}
  >
    {children}
  </th>
);

export const TableCell = ({
  children,
  className = "",
  colSpan,
}: TableCellProps) => (
  <td
    className={`px-2 py-2 whitespace-nowrap text-sm text-gray-900 ${className}`}
    colSpan={colSpan}
  >
    {children}
  </td>
);

export interface ColumnType<T> {
  header: string;
  accessor?: keyof T;
  cell?: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: ColumnType<T>[];
  data: T[];
  pending?: boolean;
  error?: string | null;
}

export function DataTable<T extends object>({
  pending,
  columns,
  data,
  error,
}: DataTableProps<T>) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((header) => (
            <TableHead key={header.header}>{header.header}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {pending &&
          Array.from({ length: columns.length }).map((_, index) => (
            <SkeletonRow key={index} columns={columns.length} />
          ))}
        {error && (
          <TableCell>
            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
              <div className="flex items-center">
                <div className="shrink-0">
                  <svg
                    className="h-5 w-5 text-red-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    Error al cargar las órdenes
                  </h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>{error}</p>
                  </div>
                </div>
              </div>
            </div>
          </TableCell>
        )}
        {data.length === 0 && !pending && !error ? (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className="text-center py-8 text-gray-500"
            >
              No hay órdenes disponibles
            </TableCell>
          </TableRow>
        ) : (
          data.map((datarow, index) => (
            <TableRow key={"row-" + index}>
              {columns.map((column) => (
                <TableCell key={String(column.accessor)}>
                  {column.accessor
                    ? ((datarow as Record<string, unknown>)[
                        column.accessor as string
                      ] as ReactNode)
                    : column.cell
                    ? column.cell(datarow)
                    : null}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
