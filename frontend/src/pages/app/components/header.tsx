import SelectView from "./view-selector";
import { Select } from "../../../components/ui/select";
import { Input } from "../../../components/ui/input";
import { useFilters } from "../store/useFilter";
import { statusOptions } from "../constants/status-filter";
import type { OrderStatusLabels } from "../../../constants/order";

type StatusType = keyof typeof OrderStatusLabels;
type StatusOptionValue = StatusType | null;

export default function Header() {
  const { status, client, setStatus, setClient } = useFilters();

  return (
    <ul className="flex justify-between items-end flex-wrap gap-3 mb-4">
      <div className="flex items-end gap-3">
        <Input
          placeholder="Buscar..."
          label="Buscar por cliente"
          type="text"
          value={client}
          onChange={(e) => setClient(e.target.value)}
        />
        <Select<StatusOptionValue>
          options={statusOptions}
          label="Estado"
          value={status as StatusOptionValue}
          onChange={(value) => setStatus(value)}
        />
      </div>
      <SelectView />
    </ul>
  );
}
