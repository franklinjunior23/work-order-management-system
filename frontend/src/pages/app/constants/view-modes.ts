import { LayoutGrid, Table } from "lucide-react";
import type { SelectOption } from "../../../components/ui/select";

type ViewType = "table" | "cards";

interface ViewOption extends SelectOption<ViewType> {
  value: ViewType;
}

export const viewModes: ViewOption[] = [
  {
    value: "table",
    icon: Table,
  },
  {
    value: "cards",
    icon: LayoutGrid,
  },
];
