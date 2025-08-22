import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import type { ISupplierForm, Supplier } from "../../types/suppliers";
import SupplierForm from "../SupplierForm";
import { handleCreateSupplier } from "../../api/suppliers";
import { useState } from "react";
import { useFeedback } from "../../hooks/useFeedback";
import { useAuth } from "../../hooks/useAuth";

interface SupplierNewProps {
  open: boolean;
  close: () => void;
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
}

const SupplierNew = ({ open, close, setSuppliers }: SupplierNewProps) => {
  const [newSupplier, setNewSupplier] = useState<ISupplierForm>({
    name: "",
    taxId: "",
    email: "",
    phone: "",
  });

  const { showLoading, showToast } = useFeedback();

  const { user } = useAuth();

  const handleSave = async () => {
    try {
      showLoading(true);
      if (!user?.id) throw new Error("User ID is undefined");
      const response = await handleCreateSupplier(user.id, newSupplier);
      setSuppliers((prev) => [...prev, response]);
      showToast({
        title: "Sucesso!",
        message: "Fornecedor adicionado com sucesso!",
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Erro!",
        message: (error as Error).message || "Erro ao adicionar fornecedor",
        type: "error",
      });
    } finally {
      close();
      showLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={close}>
      <DialogTitle>Adicionar fornecedor</DialogTitle>

      <DialogContent>
        <SupplierForm supplier={newSupplier} setSupplier={setNewSupplier} />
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

export default SupplierNew;
