import { useAppSelector } from "../store";
import { OrdersTable } from "./orders-table";
import { TableSkeleton } from "./table-skeleton";

export default function TableList() {
  const { loading, error, orders } = useAppSelector((state) => state.orders);
  
  const headers = [
    "Título",
    "Cliente",
    "Técnico",
    "Estado",
    "Prioridad",
    "Fecha de Creación",
  ];

  if (loading) {
    return <TableSkeleton headers={headers} rows={5} />;
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4">
        <div className="flex items-center">
          <div className="shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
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
    );
  }

  return <OrdersTable orders={orders || []} />;
}
