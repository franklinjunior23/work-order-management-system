import orderRepository from "./order.repository";
import historyRepository from "./history.order.repository";
import type { Request, Response } from "express";
import type { createOrderSchema } from "./order.validator";
import techinicianRepository from "../technician/techinician.repository";
import { OK, BAD_REQUEST, CREATED } from "@/utils/http-status";
import type z from "zod";

// GET /orders controller
export const getOrdersController = async (req: Request, res: Response) => {
  const orders = await orderRepository.getOrders();
  res.status(OK).json(orders);
};

// GET /orders/:id controller
export const getOrderFindByIdController = async (
  req: Request,
  res: Response
) => {
  const { id } = req.params;

  if (!id) {
    res.status(BAD_REQUEST);
    throw new Error("Order ID is required");
  }
  const order = await orderRepository.getOrderById(Number(id));

  if (!order) {
    res.status(BAD_REQUEST);
    throw new Error("Order not found");
  }

  res.status(OK).json(order);
};

// POST /orders controller
export const createOrderController = async (req: Request, res: Response) => {
  const body: z.infer<typeof createOrderSchema> = req.body;

  if (body.technicianId) {
    const technicianExists = await techinicianRepository.getTechnicianById(
      body.technicianId
    );
    if (!technicianExists) {
      res.status(BAD_REQUEST);
      throw new Error("Tecnico no encontrado");
    }
  }

  const orderNew = await orderRepository.createOrder(body);

  if (!orderNew) {
    res.status(BAD_REQUEST);
    throw new Error("Failed to create order");
  }

  res
    .status(CREATED)
    .json({ message: "Order created successfully", body: orderNew });
};

// PATCH /orders/:id/status controller
export const updateOrderStatusController = async (
  req: Request,
  res: Response
) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!id) {
    res.status(BAD_REQUEST);
    throw new Error("El ID de la orden es requerido");
  }

  const order = await orderRepository.getOrderById(Number(id));

  if (!order) {
    res.status(BAD_REQUEST);
    throw new Error("Orden no encontrada");
  }

  await historyRepository.createHistoryOrder({
    orderId: Number(id),
    event: `El estado de la orden fue cambiado a: ${status}`,
  });

  const updatedOrder = await orderRepository.updateOrder(Number(id), {
    status,
  });

  if (!updatedOrder) {
    res.status(BAD_REQUEST);
    throw new Error("No se pudo actualizar el estado de la orden");
  }

  res.status(OK).json({
    message: "Estado de la orden actualizado con éxito",
    body: updatedOrder,
  });
};
