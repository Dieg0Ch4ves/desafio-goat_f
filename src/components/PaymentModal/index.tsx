// src/components/PaymentModal.tsx
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { handleCreatePayment } from "../../api/payment";
import { useFeedback } from "../../hooks/useFeedback";
import type { IAccountPayable } from "../../types/accountPayable";
import type { PaymentMethod } from "../../types/payment";
import dayjs from "dayjs";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useAuth } from "../../hooks/useAuth";

interface Props {
  open: boolean;
  close: () => void;
  account: IAccountPayable;
  onPaid: (updatedAccount: IAccountPayable) => void;
}

const METHODS: PaymentMethod[] = ["PIX", "BOLETO", "TRANSFER", "CASH", "CARD"];

export default function PaymentModal({ open, close, account, onPaid }: Props) {
  const [amount, setAmount] = useState<number>(0);
  const [paymentDate, setPaymentDate] = useState(dayjs());
  const [method, setMethod] = useState<PaymentMethod>("PIX");
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { showLoading, showToast } = useFeedback();

  const { user } = useAuth();

  useEffect(() => {
    if (open) {
      setAmount(+(account.originalAmount - account.paidAmount).toFixed(2));
      setPaymentDate(dayjs());
      setMethod("PIX");
      setNote("");
    }
  }, [open, account]);

  const remaining = useMemo(() => {
    return +(account.originalAmount - account.paidAmount);
  }, [account]);

  const validate = () => {
    if (!amount || amount <= 0) {
      showToast({
        title: "Erro",
        message: "Valor deve ser maior que 0",
        type: "error",
      });
      return false;
    }
    if (amount > remaining) {
      showToast({
        title: "Erro",
        message: "Valor não pode ser maior que o restante",
        type: "error",
      });
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      showLoading(true);
      setIsSubmitting(true);
      const payload = {
        accountId: account.id,
        paymentDate: paymentDate.format("YYYY-MM-DD"),
        amount,
        method,
        note: note || null,
        processedBy: user?.id,
      };
      const payment = await handleCreatePayment(payload);

      // opcional: buscar pagamentos para mostrar histórico, aqui apenas atualizamos conta localmente
      const newPaid = +(account.paidAmount + payment.amount);
      const cappedPaid = Math.min(newPaid, account.originalAmount);

      const updatedAccount: IAccountPayable = {
        ...account,
        paidAmount: cappedPaid,
        status:
          cappedPaid >= account.originalAmount
            ? "PAID"
            : cappedPaid > 0
            ? "PARTIALLY_PAID"
            : account.dueDate < dayjs().format("YYYY-MM-DD")
            ? "OVERDUE"
            : "OPEN",
      };

      onPaid(updatedAccount);
      showToast({
        title: "Sucesso",
        message: "Pagamento registrado",
        type: "success",
      });
      close();
    } catch (error) {
      showToast({
        title: "Erro",
        message: (error as Error).message || "Erro ao processar pagamento",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
      showLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={close} fullWidth maxWidth="sm">
      <DialogTitle>Registrar Pagamento</DialogTitle>
      <DialogContent>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Stack spacing={2} mt={1}>
            <Typography variant="body2">
              Descrição: {account.description}
            </Typography>
            <Typography variant="body2">
              Pendência: R$ {remaining.toFixed(2)}
            </Typography>

            <TextField
              label="Valor"
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              inputProps={{ step: "0.01", min: 0 }}
              fullWidth
            />

            <DatePicker
              label="Data do pagamento"
              value={paymentDate}
              onChange={(newVal) => setPaymentDate(newVal ?? dayjs())}
              slotProps={{ textField: { fullWidth: true } }}
            />

            <TextField
              select
              label="Método"
              value={method}
              onChange={(e) => setMethod(e.target.value as PaymentMethod)}
              fullWidth
            >
              {METHODS.map((m) => (
                <MenuItem key={m} value={m}>
                  {m}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Observação (opcional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              fullWidth
            />
          </Stack>
        </LocalizationProvider>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={close} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting}
        >
          Confirmar Pagamento
        </Button>
      </DialogActions>
    </Dialog>
  );
}
