import { z } from "zod";
import { IOrderPriority } from "../../../types/models/order";
export const createOrderSchema = z.object({
  title: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  description: z
    .string()
    .min(10, "La descripción debe tener al menos 10 caracteres"),
  client: z.string().min(1, "Debes seleccionar un cliente"),
  priority: z.enum(IOrderPriority, "Debes seleccionar una prioridad"),
  technicianId: z.number().optional(),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
