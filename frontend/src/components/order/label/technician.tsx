import { CircleDashed, CircleUser } from "lucide-react";
import type { Itechnician } from "@/types/models/technician";
import { cn } from "@/utils/tw-merge";

type TechnicianLabelProps = {
  value?: Itechnician;
};

export default function TechnicianLabel({ value }: TechnicianLabelProps) {
  const isExist = Boolean(value && value.id);
  const IconLabel = isExist ? CircleUser : CircleDashed;
  const label = isExist ? value?.name : "Sin asignar";

  return (
    <span
      className={cn(
        "px-2 py-1 text-sm font-medium rounded-full inline-flex items-center gap-1",
        isExist ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
      )}
    >
      <IconLabel className="size-4" /> {label}
    </span>
  );
}
