import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { handleUpdateSupplier } from "../../api/suppliers";
import { useFeedback } from "../../hooks/useFeedback";
import type { ISupplierForm, Supplier } from "../../types/suppliers";
import SupplierForm from "../SupplierForm";
import { useState } from "react";

interface SupplierEditProps {
  open: boolean;
  close: () => void;
  supllierToEdit: Supplier;
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
}

const SupplierEdit = ({
  open,
  close,
  supllierToEdit,
  setSuppliers,
}: SupplierEditProps) => {
  const [editSupllier, setEditSupplier] = useState<ISupplierForm>({
    name: supllierToEdit.name,
    taxId: supllierToEdit.taxId,
    email: supllierToEdit.email,
    phone: supllierToEdit.phone,
  });

  const { showLoading, showToast } = useFeedback();

  const handleSave = async () => {
    try {
      showLoading(true);
      const response = await handleUpdateSupplier(
        supllierToEdit.id,
        editSupllier
      );
      setSuppliers((prev) =>
        prev.map((supplier) =>
          supplier.id === supllierToEdit.id ? response : supplier
        )
      );
      showToast({
        title: "Sucesso!",
        message: "Fornecedor atualizado com sucesso!",
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Erro!",
        message: (error as Error).message || "Erro ao atualizar fornecedor",
        type: "error",
      });
    } finally {
      close();
      showLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={close}>
      <DialogTitle>Editar fornecedor</DialogTitle>

      <DialogContent>
        <SupplierForm supplier={editSupllier} setSupplier={setEditSupplier} />
      </DialogContent>

      <DialogActions>
        <Button onClick={close} color="primary">
          Cancelar
        </Button>
        <Button onClick={handleSave} color="secondary">
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SupplierEdit;
