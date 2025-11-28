import { Select } from "../../../components/ui/select";
import { viewModes } from "../constants/view-modes";
import useViewMode from "../store/useViewMode";

type ViewType = "table" | "cards";

export default function SelectView() {
  const { setModeList, modeList } = useViewMode();

  const handleViewChange = (value: ViewType) => {
    setModeList(value);
  };

  return (
    <div className="inline-block">
      <Select<ViewType>
        options={viewModes}
        value={modeList}
        onChange={handleViewChange}
      />
    </div>
  );
}
