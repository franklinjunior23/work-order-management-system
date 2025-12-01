import { useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../../../redux";
import { useFilters } from "../../store/useFilter";
import { getOrderById } from "../../../../redux/order/orderThunks";
import PriorityLabel from "@/components/order/label/priority";
import TechnicianLabel from "@/components/order/label/technician";
import LabelStatus from "@/components/order/label/status";

export default function ListCard() {
  const { orders } = useAppSelector((state) => state.orders);
  const { status, client } = useFilters();
  const dispatch = useAppDispatch();

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const statusMatch = status === null || order.status === status;
      const clientMatch =
        !client || order.client.toLowerCase().includes(client.toLowerCase());
      return statusMatch && clientMatch;
    });
  }, [orders, status, client]);

  const handleOpenOrder = (id: number) => {
    dispatch(getOrderById(id));
  };
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 ">
      {filteredOrders.map((order) => (
        <div
          className="p-3 border border-gray-300 rounded-xl"
          key={order.id}
          onClick={() => handleOpenOrder(order.id)}
        >
          <header className="flex justify-between items-center ">
            <h3 className="text-lg font-semibold mb-2">
              #{order.id} {order.title}
            </h3>
            <PriorityLabel value={order.priority} />
          </header>
          <p className="text-sm text-gray-600 mb-1">{order.client}</p>
          <div className="p-2 bg-gray-100 mt-3 rounded-lg ">
            <h5 className="font-semibold mb-1 text-sm">Tecnico Asignado</h5>
            <TechnicianLabel value={order.technician} />
          </div>
          <hr className="text-gray-300 my-4" />
          <LabelStatus value={order.status} />
        </div>
      ))}
    </ul>
  );
}
