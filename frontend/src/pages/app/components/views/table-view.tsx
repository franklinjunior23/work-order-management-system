import { useAppSelector } from "../../../../redux";

import { useMemo } from "react";
import { useFilters } from "../../store/useFilter";
import { DataTable } from "../../../../components/ui/table";
import columns from "./columns";

export default function ListTable() {
  const { fetchLoading, fetchError, orders } = useAppSelector(
    (state) => state.orders
  );
  const { status, client } = useFilters();

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const statusMatch = status === null || order.status === status;
      const clientMatch =
        !client || order.client.toLowerCase().includes(client.toLowerCase());
      return statusMatch && clientMatch;
    });
  }, [orders, status, client]);

  return (
    <DataTable
      columns={columns()}
      data={filteredOrders}
      pending={fetchLoading}
      error={fetchError}
    />
  );
}
