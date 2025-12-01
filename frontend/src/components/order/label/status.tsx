import { OrderStatusLabels } from "@/constants/order";
import {
  CircleCheck,
  CircleX,
  Loader,
  SquircleDashed,
  type LucideIcon,
} from "lucide-react";

interface LabelStatusProps {
  value: keyof typeof OrderStatusLabels;
}

export default function LabelStatus({ value }: LabelStatusProps) {
  const statusColors: Record<
    keyof typeof OrderStatusLabels,
    {
      className: string;
      icon?: LucideIcon;
    }
  > = {
    pending: {
      className: "bg-gray-100 text-gray-700",
      icon: SquircleDashed,
    },
    in_progress: {
      className: "bg-blue-100 text-blue-700",
      icon: Loader,
    },
    completed: {
      className: "bg-green-100 text-green-700",
      icon: CircleCheck,
    },
    canceled: {
      className: "bg-red-100 text-red-700",
      icon: CircleX,
    },
  };

  const Icon = statusColors[value].icon;
  return (
    <span
      className={`inline-flex px-3 py-1 gap-1 items-center  leading-5 font-semibold rounded-full  ${statusColors[value].className}`}
    >
      {Icon && <Icon className=" size-4" />}
      {OrderStatusLabels[value]}
    </span>
  );
}
