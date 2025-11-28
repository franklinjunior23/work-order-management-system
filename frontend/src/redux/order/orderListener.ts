import { createListenerMiddleware } from "@reduxjs/toolkit";
import { createOrder, updateStatusOrder } from "./orderThunks";
import { toast } from "sonner";
import { OrderStatusLabels } from "../../constants/order";

export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  actionCreator: createOrder.fulfilled,
  effect: (action) => {
    toast.success(`Orden ${action.payload.body.title} creada con éxito`);
  },
});

listenerMiddleware.startListening({
  actionCreator: createOrder.rejected,
  effect: (action) => {
    toast.error(`Error: ${action.payload}`);
  },
});

listenerMiddleware.startListening({
  actionCreator: updateStatusOrder.fulfilled,
  effect: (action) => {
    toast.success(
      `Estado cambiado a: ${OrderStatusLabels[action.payload.body.status]}`
    );
  },
});
listenerMiddleware.startListening({
  actionCreator: updateStatusOrder.rejected,
  effect: (action) => {
    toast.error(`Error: ${action.payload}`);
  },
});
