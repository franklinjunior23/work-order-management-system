import { OrderPriorityLabels } from "@/constants/order";
import { CircleSmall } from "lucide-react";

interface PriorityLabelProps {
  value: keyof typeof OrderPriorityLabels;
}

const priorityColors: Record<keyof typeof OrderPriorityLabels, string> = {
  low: "bg-green-100 text-green-800 ",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
  urgent: "bg-purple-100 text-purple-800",
};

export default function PriorityLabel({ value }: PriorityLabelProps) {
  return (
    <span
      className={`px-3 inline-flex items-center py-1 leading-5 font-semibold rounded-full ${priorityColors[value]}`}
    >
      <CircleSmall className="size-3 mr-1 " />
      {OrderPriorityLabels[value]}
    </span>
  );
}
