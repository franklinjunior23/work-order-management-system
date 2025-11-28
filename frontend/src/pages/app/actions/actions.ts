import { useAppDispatch } from "../../../redux";
import { getOrderById } from "../../../redux/order/orderThunks";

export function HandleViewDetail() {
  const dispatch = useAppDispatch();
  const handle = (orderId: number) => {
    dispatch(getOrderById(orderId));
  };
  return {
    handle,
  };
}
