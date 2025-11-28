import { TableCell, TableRow } from "./table";

interface SkeletonRowProps {
  columns: number;
}

export const SkeletonCell = () => (
  <TableCell>
    <div className="animate-pulse">
      <div className="h-4 bg-gray-200 rounded-md w-3/4"></div>
    </div>
  </TableCell>
);

export const SkeletonRow = ({ columns }: SkeletonRowProps) => (
  <TableRow>
    {Array.from({ length: columns }).map((_, index) => (
      <SkeletonCell key={index} />
    ))}
  </TableRow>
);
