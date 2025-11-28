import { Router } from "express";
import { validate } from "../../utils/validator";
import {
  createOrderController,
  getOrderFindByIdController,
  getOrdersController,
  updateOrderStatusController,
} from "./order.controller";
import { createOrderSchema, updateOrderStatusSchema } from "./order.validator";

const router: Router = Router();

router.get("/", getOrdersController);
router.get("/:id", getOrderFindByIdController);

router.post("/", validate(createOrderSchema), createOrderController);

router.patch(
  "/:id/status",
  validate(updateOrderStatusSchema),
  updateOrderStatusController
);

export default router;
