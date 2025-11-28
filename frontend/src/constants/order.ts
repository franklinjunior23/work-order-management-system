import type { IOrderPriority, IOrderStatus } from "../types/models/order";

type StatusType = typeof IOrderStatus;

export const OrderStatusLabels: Record<keyof StatusType, string> = {
  pending: "Pendiente",
  in_progress: "En progreso",
  completed: "Completada",
  canceled: "Cancelada",
};

export const OrderPriorityLabels: Record<keyof typeof IOrderPriority, string> = {
  low: "Baja",
  medium: "Media",
  high: "Alta",
  urgent: "Urgente",
};
