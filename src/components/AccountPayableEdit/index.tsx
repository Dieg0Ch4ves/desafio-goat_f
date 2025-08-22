import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useState } from "react";
import { handleUpdateAccountPayable } from "../../api/accountsPayable";
import { useFeedback } from "../../hooks/useFeedback";
import type {
  IAccountPayable,
  IAccountPayableForm,
} from "../../types/accountPayable";
import AccountPayableForm from "../AccountPayableForm";

interface AccountPayableEditProps {
  open: boolean;
  close: () => void;
  accountToEdit: IAccountPayable;
  setAccounts: React.Dispatch<React.SetStateAction<IAccountPayable[]>>;
}

const AccountPayableEdit = ({
  open,
  close,
  accountToEdit,
  setAccounts,
}: AccountPayableEditProps) => {
  const [editAccount, setEditAccount] = useState<IAccountPayableForm>({
    supplierId: accountToEdit.supplierId,
    description: accountToEdit.description,
    category: accountToEdit.category,
    originalAmount: accountToEdit.originalAmount,
    paidAmount: accountToEdit.paidAmount,
    issueDate: accountToEdit.issueDate,
    dueDate: accountToEdit.dueDate,
    status: accountToEdit.status,
    notes: accountToEdit.notes,
  });

  const { showLoading, showToast } = useFeedback();

  const handleSave = async () => {
    try {
      showLoading(true);
      const response = await handleUpdateAccountPayable(
        accountToEdit.id,
        editAccount
      );
      setAccounts((prev) =>
        prev.map((supplier) =>
          supplier.id === accountToEdit.id ? response : supplier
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
      <DialogTitle>Editar uma conta de pagamento</DialogTitle>

      <DialogContent>
        <AccountPayableForm account={editAccount} setAccount={setEditAccount} />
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

export default AccountPayableEdit;
