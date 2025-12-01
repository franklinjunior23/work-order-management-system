import { Eye } from "lucide-react";
import { formatDate } from "date-fns";
import type { ColumnType } from "@/components/ui/table";
import type { IOrder } from "@/types/models/order";
import { HandleViewDetail } from "../../actions/actions";
import TechnicianLabel from "@/components/order/label/technician";
import LabelStatus from "@/components/order/label/status";
import PriorityLabel from "@/components/order/label/priority";

const columns = (): ColumnType<IOrder>[] => {
  const { handle } = HandleViewDetail();
  return [
    {
      header: "Título",
      accessor: "title",
    },
    {
      header: "Cliente",
      accessor: "client",
    },
    {
      header: "Técnico",
      cell: (row) => <TechnicianLabel value={row.technician} />,
    },
    {
      header: "Estado",
      cell: (row) => <LabelStatus value={row.status} />,
    },
    {
      header: "Prioridad",
      cell: (row) => <PriorityLabel value={row.priority} />,
    },
    {
      header: "Creado En",
      cell: (row) => String(formatDate(new Date(row.createdAt), "dd/MM/yyyy")),
    },
    {
      header: "",
      cell: (row) => (
        <Eye onClick={() => handle(row.id)} className="size-4 text-gray-500" />
      ),
    },
  ];
};

export default columns;
