import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useState } from "react";
import { handleCreateAccountPayable } from "../../api/accountsPayable";
import { useFeedback } from "../../hooks/useFeedback";
import type {
  IAccountPayable,
  IAccountPayableForm,
} from "../../types/accountPayable";
import AccountPayableForm from "../AccountPayableForm";

interface AccountPayableNewProps {
  open: boolean;
  close: () => void;
  supplierId: string | undefined;
  setAccounts: React.Dispatch<React.SetStateAction<IAccountPayable[]>>;
}

const AccountPayableNew = ({
  open,
  close,
  supplierId,
  setAccounts,
}: AccountPayableNewProps) => {
  const [newAccount, setNewAccount] = useState<IAccountPayableForm>({
    supplierId: supplierId || "",
    description: "",
    category: "",
    originalAmount: 0,
    paidAmount: 0,
    issueDate: "",
    dueDate: "",
    status: "",
    notes: "",
  });

  const { showLoading, showToast } = useFeedback();

  const handleSave = async () => {
    try {
      showLoading(true);
      const response = await handleCreateAccountPayable(newAccount);
      setAccounts((prev) => [...prev, response]);
      showToast({
        title: "Sucesso!",
        message: "Conta de pagamento adicionado com sucesso!",
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "Erro!",
        message:
          (error as Error).message || "Erro ao adicionar conta de pagamento",
        type: "error",
      });
    } finally {
      close();
      showLoading(false);
    }
  };

  return (
    <Dialog fullWidth open={open} onClose={close}>
      <DialogTitle>Adicionar Conta de Pagamento</DialogTitle>

      <DialogContent>
        <AccountPayableForm account={newAccount} setAccount={setNewAccount} />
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

export default AccountPayableNew;
