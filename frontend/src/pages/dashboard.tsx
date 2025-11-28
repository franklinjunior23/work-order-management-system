import { useEffect } from "react";
import { getOrders } from "../redux/order/orderThunks";
import { useAppDispatch } from "../redux";
import OrderViewData from "./app/components/view-type";
import Header from "./app/components/header";
import DialogDetails from "./app/components/dialog-details";
import { getTechnicians } from "../redux/technician/technicianThunks";
import ButtonCreate from "./app/components/dialog-create";

export default function PageDashboard() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getOrders());
    dispatch(getTechnicians());
  }, [dispatch]);

  return (
    <main className="p-4 container mx-auto">
      <header className=" justify-between items-center mb-5 sm:flex ">
        <h2 className="text-3xl font-semibold">Órdenes de Servicio</h2>
        <div className="mt-5 sm:mt-0">
          <ButtonCreate />
        </div>
      </header>
      <Header />
      <section className="mt-3">
        <OrderViewData />
      </section>
      <DialogDetails />
    </main>
  );
}
