import { OrderPriorityLabels } from "../../../../constants/order";

export default function PriorityLabel({
  priority,
}: {
  priority: keyof typeof OrderPriorityLabels;
}) {
  const priorityColors: Record<keyof typeof OrderPriorityLabels, string> = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
    urgent: "bg-purple-100 text-purple-800",
  };

  return (
    <span
      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${priorityColors[priority]}`}
    >
      {OrderPriorityLabels[priority]}
    </span>
  );
}
