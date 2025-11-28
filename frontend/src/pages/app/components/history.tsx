import { formatDate } from "date-fns";
import { OrderStatusLabels } from "../../../constants/order";
import type { IOrderHistory } from "../../../types/models/order";

interface HistoryProps {
  data: IOrderHistory[];
}
export type StatusKey = keyof typeof OrderStatusLabels;

const keys = Object.keys(OrderStatusLabels) as StatusKey[]; // ✅ casteamos a StatusKey[]

export default function History({ data }: HistoryProps) {
  function translateOrderStatus(text: string): string {
    // Iteramos por cada key
    let translated = text;
    for (const key of keys) {
      // Creamos un regex para reemplazar todas las ocurrencias
      const regex = new RegExp(`\\b${key}\\b`, "g");
      translated = translated.replace(
        regex,
        OrderStatusLabels[key] as unknown as string
      );
    }
    return translated;
  }
  return (
    <div className="pt-4 border-t border-border border-gray-400 space-y-3">
      <p className="text-sm font-medium">Historial de Cambios</p>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {data.map((entry) => (
          <div
            key={entry.id}
            className="flex gap-3 text-sm border-l-2 border-border pl-3 py-1"
          >
            <div>
              <p className="font-medium">{translateOrderStatus(entry.event)}</p>
              <p className="text-xs text-muted-foreground">
                {formatDate(new Date(entry.createdAt), "dd/MM/yyyy HH:mm")}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
