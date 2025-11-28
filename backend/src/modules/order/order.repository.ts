import type { Order } from "../../generated/prisma/client";
import { prisma } from "../../utils/prisma";

// REPOSITORY: Get all orders
const getOrders = async (): Promise<Order[]> => {
  return prisma.order.findMany({
    include: {
      technician: true,
    },
  });
};

// REPOSITORY: Get find by ID
const getOrderById = async (id: number): Promise<Order | null> => {
  return prisma.order.findUnique({
    where: { id },
    include: {
      technician: true,
      orderHistories: true,
    },
  });
};

type CreateOrderData = Pick<
  Order,
  "description" | "priority" | "title" | "client"
>;
// REPOSITORY: Create a new order
const createOrder = async (data: CreateOrderData): Promise<Order> => {
  return prisma.order.create({
    data,
    include: {
      technician: true,
    },
  });
};

// REPOSITORY: Update an existing order
const updateOrder = async (
  id: number,
  data: Partial<Order>
): Promise<Order> => {
  return prisma.order.update({
    where: { id },
    include: {
      orderHistories: true,
      technician: true,
    },
    data,
  });
};

export default {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
};
