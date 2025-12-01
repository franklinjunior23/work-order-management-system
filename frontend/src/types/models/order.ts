import type { Itechnician } from "./technician";

export const IOrderStatus = {
  pending: "pending",
  in_progress: "in_progress",
  completed: "completed",
  canceled: "canceled",
} as const;
export const IOrderPriority = {
  low: "low",
  medium: "medium",
  high: "high",
  urgent: "urgent",
} as const;

export interface IOrderHistory {
  id: number;
  orderId: number;

  event: string;
  createdAt: Date;
}

export interface IOrder {
  id: number;
  title: string;
  description: string;
  client: string;
  technicianId?: number;
  technician?: Itechnician;
  status: keyof typeof IOrderStatus;
  priority: keyof typeof IOrderPriority;
  createdAt: Date;
  updatedAt: Date;
  orderHistories?: IOrderHistory[];
}
