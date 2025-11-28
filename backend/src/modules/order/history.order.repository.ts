import type { Order, OrderHistory } from "../../generated/prisma/client";
import { prisma } from "../../utils/prisma";

const createHistoryOrder = async (
  data: Omit<OrderHistory, "id" | "createdAt">
): Promise<OrderHistory> => {
  return prisma.orderHistory.create({
    data,
  });
};

export default {
  createHistoryOrder,
};
