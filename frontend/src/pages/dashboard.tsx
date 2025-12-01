import { useEffect } from "react";
import OrderViewData from "./app/components/view-type";
import Header from "./app/components/header";
import DialogDetails from "./app/components/dialog-details";
import Hero from "./app/components/hero";
import { getTechnicians } from "../redux/technician/technicianThunks";
import { getOrders } from "../redux/order/orderThunks";
import { useAppDispatch } from "../redux";

export default function PageDashboard() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getOrders());
    dispatch(getTechnicians());
  }, [dispatch]);

  return (
    <main className="p-5 max-w-7xl mx-auto">
      <Hero />
      <section className="mt-10">
        <Header />
        <div className="mt-5">
          <OrderViewData />
        </div>
      </section>
      <DialogDetails />
    </main>
  );
}
