import type { SelectOption } from "../../../components/ui/select";
import { OrderStatusLabels } from "../../../constants/order";

type StatusType = keyof typeof OrderStatusLabels;
type StatusOptionValue = StatusType | null;

interface ViewOption extends SelectOption<StatusOptionValue> {
  value: StatusOptionValue;
}
export const statusOptions: ViewOption[] = [
  { value: null, label: "Todos" },
  ...(Object.keys(OrderStatusLabels) as StatusType[]).map((key) => ({
    value: key,
    label: OrderStatusLabels[key],
  })),
];


