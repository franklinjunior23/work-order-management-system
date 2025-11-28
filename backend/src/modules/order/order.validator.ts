import { z } from "zod";
import { OrderPriority, OrderStatus } from "../../generated/prisma/enums";

export const createOrderSchema = z.object({
  title: z.string().nonempty("Título es requerido"),
  description: z.string().nonempty("Descripción es requerida"),
  priority: z.enum(OrderPriority, "Prioridad es requerida"),
  client: z.string().nonempty("Cliente es requerido"),
  technicianId: z.number("TechnicianId es requerido").optional(),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(OrderStatus, "Estado es requerido"),
});
