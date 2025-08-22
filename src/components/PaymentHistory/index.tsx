import { Delete, History } from "@mui/icons-material";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import {
  handleDeletePayment,
  handleGetPaymentsByAccount,
} from "../../api/payment";
import { useFeedback } from "../../hooks/useFeedback";
import type { Payment } from "../../types/payment";
import type { IAccountPayable } from "../../types/accountPayable";
import { handleGetAccountPayableById } from "../../api/accountsPayable";

interface Props {
  open: boolean;
  onClose: () => void;
  accountId: string;
  onAccountUpdated?: (updatedAccount: IAccountPayable | null) => void;
}

export default function PaymentHistory({
  open,
  onClose,
  accountId,
  onAccountUpdated,
}: Props) {
  const [payments, setPayments] = useState<Payment[]>([]);
  const { showLoading, showToast } = useFeedback();

  useEffect(() => {
    if (!open) return;
    let mounted = true;
    (async () => {
      try {
        showLoading(true);
        const data = await handleGetPaymentsByAccount(accountId);
        if (!mounted) return;
        setPayments(data);
      } catch (error) {
        showToast({
          title: "Erro",
          message: (error as Error).message || "Erro ao carregar histórico",
          type: "error",
        });
      } finally {
        showLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [open, accountId]);

  const handleDelete = async (paymentId: string) => {
    const ok = confirm(
      "Tem certeza que deseja remover este pagamento? Essa ação irá atualizar a conta."
    );
    if (!ok) return;

    try {
      showLoading(true);
      await handleDeletePayment(paymentId);

      const updatedAccount = await handleGetAccountPayableById(accountId);

      setPayments((prev) => prev.filter((p) => p.id !== paymentId));
      showToast({
        title: "Sucesso",
        message: "Pagamento removido",
        type: "success",
      });

      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      onAccountUpdated && onAccountUpdated(updatedAccount);
    } catch (error) {
      showToast({
        title: "Erro",
        message: (error as Error).message || "Erro ao deletar pagamento",
        type: "error",
      });
    } finally {
      showLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Stack direction="row" alignItems="center" spacing={1}>
          <History /> <span>Histórico de Pagamentos</span>
        </Stack>
      </DialogTitle>

      <DialogContent>
        {payments.length === 0 ? (
          <Typography>Nenhum pagamento registrado.</Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Data</TableCell>
                <TableCell>Valor</TableCell>
                <TableCell>Método</TableCell>
                <TableCell>Nota</TableCell>
                <TableCell>Processado por</TableCell>
                <TableCell>Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {payments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.paymentDate}</TableCell>
                  <TableCell>R$ {p.amount.toFixed(2)}</TableCell>
                  <TableCell>{p.method}</TableCell>
                  <TableCell>{p.note || "-"}</TableCell>
                  <TableCell>{p.processedBy || "-"}</TableCell>
                  <TableCell>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(p.id)}
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Fechar</Button>
      </DialogActions>
    </Dialog>
  );
}
