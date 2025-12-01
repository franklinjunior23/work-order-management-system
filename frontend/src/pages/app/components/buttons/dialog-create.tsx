import { useState } from "react";

import { Plus } from "lucide-react";
import Button from "../../../../components/ui/button";
import { ModalDialog } from "../../../../components/ui/modal";
import FormOrder from "../form/form-order";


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
        <h2 className="text-xl font-bold mb-4">Crear Nueva Orden</h2>
        <FormOrder />
      </ModalDialog>
    </>
  );
}
