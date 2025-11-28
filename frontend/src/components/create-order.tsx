import { useState } from "react";
import Button from "./shared/button";
import { ModalDialog } from "./shared/modal";
import { Plus } from "lucide-react";
import FormOrder from "../pages/app/components/form-order";

export default function ButtonCreate() {
  const [openDialog, setOpenDialog] = useState<boolean>(false);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <>
      <Button onClick={handleOpenDialog} className="flex items-center gap-1">
        <Plus className="size-4" /> Nueva orden
      </Button>
      <ModalDialog
        isOpen={openDialog}
        onClose={handleCloseDialog}
        className="min-w-[350px] sm:min-w-[500px]"
      >
        ddd <FormOrder />
      </ModalDialog>
      d
    </>
  );
}
