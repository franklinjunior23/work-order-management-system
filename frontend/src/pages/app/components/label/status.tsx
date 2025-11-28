import { OrderStatusLabels } from "../../../../constants/order";
import {
  CircleCheck,
  CircleX,
  Loader,
  SquircleDashed,
  type LucideIcon,
} from "lucide-react";

export default function LabelStatus({
  status,
}: {
  status: keyof typeof OrderStatusLabels;
}) {
  const statusColors: Record<
    keyof typeof OrderStatusLabels,
    {
      className: string;
      icon?: LucideIcon;
    }
  > = {
    pending: {
      className: "border-yellow-500 text-yellow-500",
      icon: SquircleDashed,
    },
    in_progress: {
      className: "border-blue-300 text-blue-800",
      icon: Loader,
    },
    completed: {
      className: " border-green-600 text-green-700",
      icon: CircleCheck,
    },
    canceled: {
      className: "border-red-600 text-red-700",
      icon: CircleX,
    },
  };

  const Icon = statusColors[status].icon;
  return (
    <span
      className={` inline-flex px-3 gap-1 items-center text-xs leading-5 font-semibold rounded-lg border ${statusColors[status].className}`}
    >
      {Icon && <Icon className=" size-4" />}
      {OrderStatusLabels[status]}
    </span>
  );
}
