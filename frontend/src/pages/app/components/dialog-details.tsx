import { formatDate } from "date-fns";
import { ModalDialog } from "../../../components/ui/modal";
import { useAppDispatch, useAppSelector } from "../../../redux";
import { clearSelectedOrder } from "../../../redux/order/ordersSlice";
import ChangeStatus from "./change-status";
import History from "./history";
import LabelStatus from "./label/status";
import TechnicianLabel from "./label/technician";

export default function DialogDetails() {
  const dispatch = useAppDispatch();
  const { selectedOrder } = useAppSelector((state) => state.orders);
  if (!selectedOrder) return null;

  console.log("Selected Order:", selectedOrder);
  return (
    <ModalDialog
      isOpen={!!selectedOrder}
      onClose={() => {
        dispatch(clearSelectedOrder());
      }}
      className="w-[350px] sm:max-w-[600px] md:w-[1000px] lg:max-w-4xl"
    >
      <main className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-8 lg:col-span-8 space-y-4">
          <header>
            <h2 className="text-2xl font-semibold">
              Orden #{selectedOrder.id}
            </h2>
            <p>Detalles complectos de la orden</p>
          </header>
          <section className="w-full">
            <ul className="grid gap-1.5 [&_h5]:text-gray-500 [&_h5]:tracking-wider   [&_hr]:text-gray-400 [&_ul]:py-3 w-full">
              <li>
                <h5>Titulo</h5>
                <span>{selectedOrder.title}</span>
              </li>
              <li className="w-full">
                <h5>Descripcion</h5>
                <p
                  className="w-full wrap-break-word"
                  style={{ hyphens: "auto" }}
                >
                  {selectedOrder.description}
                </p>
              </li>

              <li>
                <h5>Cliente</h5>
                <span>{selectedOrder.client}</span>
              </li>
              <hr />
              <li>
                <ul className="flex justify-between ">
                  <div>
                    <h5>Estado Actual</h5>
                    <LabelStatus status={selectedOrder.status} />
                  </div>
                  <div>
                    <h5>Tecnico Asignado</h5>
                    <span>
                      <TechnicianLabel {...selectedOrder.technician} />
                    </span>
                  </div>
                </ul>
              </li>
              <hr />
              <li>
                <ChangeStatus
                  value={selectedOrder.status}
                  orderId={selectedOrder.id}
                />
              </li>
              <hr />
              <ul className="flex justify-between items-center">
                <li className="text-sm md:text-base">
                  <h5>Fecha de Creación</h5>
                  <span>
                    {formatDate(
                      new Date(selectedOrder.createdAt),
                      "dd/MM/yyyy HH:mm"
                    )}
                  </span>
                </li>
                <li className="text-sm md:text-base">
                  <h5>Última Actualización</h5>
                  <span>
                    {formatDate(
                      new Date(selectedOrder.updatedAt),
                      "dd/MM/yyyy HH:mm"
                    )}
                  </span>
                </li>
              </ul>
            </ul>
          </section>
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-4">
          <History data={selectedOrder.orderHistories || []} />
        </div>
      </main>
    </ModalDialog>
  );
}
