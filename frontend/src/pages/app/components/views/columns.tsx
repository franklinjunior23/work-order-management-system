import { Eye } from "lucide-react";
import type { ColumnType } from "../../../../components/ui/table";
import type { IOrder } from "../../../../types/models/order";
import LabelStatus from "../label/status";
import { HandleViewDetail } from "../../actions/actions";
import PriorityLabel from "../label/priority";
import TechnicianLabel from "../label/technician";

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
      cell: (row) => <TechnicianLabel {...row.technician} />,
    },
    {
      header: "Estado",
      cell: (row) => <LabelStatus status={row.status} />,
    },
    {
      header: "Prioridad",
      cell: (row) => <PriorityLabel priority={row.priority} />,
    },
    {
      header: "",
      cell: (row) => <Eye onClick={() => handle(row.id)} />,
    },
  ];
};

export default columns;
