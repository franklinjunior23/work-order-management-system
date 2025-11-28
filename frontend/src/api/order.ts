import type { IOrder } from "../types/models/order";
import instanceAxios from "../utils/axios";

export async function GetOrderRequest(): Promise<IOrder[]> {
  const res = await instanceAxios.get("/order");
  return res.data;
}

export async function GetOrderByIdRequest(id: number): Promise<IOrder> {
  const res = await instanceAxios.get(`/order/${id}`);
  return res.data;
}

export type CreateOrderData = Pick<
  IOrder,
  "title" | "description" | "priority" | "client" | "technicianId"
>;
export async function CreateOrderRequest(orderData: CreateOrderData): Promise<{
  message: string;
  body: IOrder;
}> {
  const res = await instanceAxios.post("/order", orderData);
  return res.data;
}

export type UpdateOrderData = Pick<IOrder, "status">;
export async function UpdateStatusOrderRequest(
  id: number,
  orderData: UpdateOrderData
): Promise<{
  message: string;
  body: IOrder;
}> {
  const res = await instanceAxios.patch(`/order/${id}/status`, orderData);
  return res.data;
}
