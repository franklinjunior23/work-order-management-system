import type { Itechnician } from "../../../../types/models/technician";

type TechnicianLabelProps = Partial<Itechnician>;

export default function TechnicianLabel({ name }: TechnicianLabelProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full ${
        name ? "bg-blue-100" : "bg-gray-100"
      } px-2.5 py-0.5 text-xs font-medium ${
        name ? "text-blue-800" : "text-gray-800"
      }`}
    >
      {!name ? "Sin asignar" : name}
    </span>
  );
}
