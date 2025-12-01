import { Select } from "../../../../components/ui/select";
import { OrderStatusLabels } from "../../../../constants/order";
import { useAppDispatch } from "../../../../redux";
import { updateStatusOrder } from "../../../../redux/order/orderThunks";

interface ChangeStatusProps {
  value: keyof typeof OrderStatusLabels;
  orderId: number;
}

type StatusKey = keyof typeof OrderStatusLabels;

export default function ChangeStatus({ value, orderId }: ChangeStatusProps) {
  const dispatch = useAppDispatch();

  const options: { value: StatusKey; label: string }[] = (
    Object.keys(OrderStatusLabels) as StatusKey[]
  ).map((key) => ({
    value: key,
    label: OrderStatusLabels[key],
  }));

  const handleChange = (newValue: keyof typeof OrderStatusLabels) => {
    if (newValue === value) return;
    dispatch(
      updateStatusOrder({
        id: orderId,
        orderData: { status: newValue },
      })
    );
  };
  return (
    <Select
      label="Cambiar Estado"
      options={options}
      value={value}
      onChange={handleChange}
    />
  );
}
