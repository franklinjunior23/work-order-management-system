import useViewMode from "../store/useViewMode";
import ListCard from "./views/card-view";
import LisTable from "./views/table-view";

export default function OrderViewData() {
  const { modeList } = useViewMode();

  return (
    <section>
      {modeList === "table" && <LisTable />}
      {modeList === "cards" && <ListCard />}
    </section>
  );
}
