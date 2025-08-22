import {
  Add,
  Delete,
  Edit,
  History,
  Info,
  Paid,
  ReceiptLong,
} from "@mui/icons-material";
import {
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  handleDeleteAccountPayable,
  handleGetAccountPayableBySupplier,
} from "../api/accountsPayable";
import { useFeedback } from "../hooks/useFeedback";
import type { IAccountPayable } from "../types/accountPayable";
import type { AxiosError } from "axios";
import AccountPayableNew from "../components/AccountPayableNew";
import AccountPayableEdit from "../components/AccountPayableEdit";
import PaymentModal from "../components/PaymentModal";
import PaymentHistory from "../components/PaymentHistory";

interface ErrorResponse {
  message?: string;
}

const AccountPayable = () => {
  const { supplierId } = useParams<{ supplierId: string }>();

  const [accounts, setAccounts] = useState<IAccountPayable[]>([]);
  const [openNew, setOpenNew] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editAccount, setEditAccount] = useState<IAccountPayable | null>(null);

  const [openPayment, setOpenPayment] = useState(false);
  const [selectedAccount, setSelectedAccount] =
    useState<IAccountPayable | null>(null);

  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyAccountId, setHistoryAccountId] = useState<string | null>(null);

  const { showLoading, showToast } = useFeedback();

  useEffect(() => {
    async function fetchAccounts() {
      try {
        showLoading(true);
        if (!supplierId) throw new Error("Supplier ID is undefined");
        const data = await handleGetAccountPayableBySupplier(supplierId);

        setAccounts(data);
      } catch (error) {
        const axiosError = error as AxiosError<ErrorResponse>;
        console.log(axiosError);
        showToast({
          title: "Erro!",
          message: "Erro ao buscar contas a pagar",
          type: "error",
        });
      } finally {
        showLoading(false);
      }
    }
    fetchAccounts();
  }, [supplierId]);

  const handleEdit = (account: IAccountPayable) => {
    setEditAccount(account);
    setOpenEdit(true);
  };

  const handleDelete = async (accountId: string) => {
    try {
      showLoading(true);
      const isDelete = confirm(
        "Tem certeza que deseja deletar esta conta de pagamento?"
      );
      if (isDelete) {
        await handleDeleteAccountPayable(accountId);
        showToast({
          title: "Sucesso!",
          message: "Conta de pagamento deletada com sucesso",
          type: "success",
        });

        setAccounts((prev) =>
          prev.filter((account) => account.id !== accountId)
        );
      }
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      showToast({
        title: "Erro!",
        message:
          axiosError.response?.data?.message ||
          "Erro ao deletar conta de pagamento",
        type: "error",
      });
    } finally {
      showLoading(false);
    }
  };

  const handleOpenPayment = (account: IAccountPayable) => {
    setSelectedAccount(account);
    setOpenPayment(true);
  };

  const handleAccountPaidUpdate = (updatedAccount: IAccountPayable) => {
    setAccounts((prev) =>
      prev.map((a) => (a.id === updatedAccount.id ? updatedAccount : a))
    );
  };

  const openHistory = (accountId: string) => {
    setHistoryAccountId(accountId);
    setHistoryOpen(true);
  };

  return (
    <Stack component={Paper} padding={2} spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h4" gutterBottom>
          Contas a Pagar
        </Typography>
        <Button
          onClick={() => setOpenNew(true)}
          variant="contained"
          color="success"
        >
          <Add />
        </Button>
      </Stack>

      <AccountPayableNew
        open={openNew}
        supplierId={supplierId}
        close={() => setOpenNew(false)}
        setAccounts={setAccounts}
      />
      {editAccount && (
        <AccountPayableEdit
          open={openEdit}
          accountToEdit={editAccount}
          close={() => setOpenEdit(false)}
          setAccounts={setAccounts}
        />
      )}

      {selectedAccount && (
        <PaymentModal
          open={openPayment}
          close={() => {
            setOpenPayment(false);
            setSelectedAccount(null);
          }}
          account={selectedAccount}
          onPaid={handleAccountPaidUpdate}
        />
      )}

      {historyAccountId && (
        <PaymentHistory
          open={historyOpen}
          onClose={() => {
            setHistoryOpen(false);
            setHistoryAccountId(null);
          }}
          accountId={historyAccountId}
          onAccountUpdated={() => {
            // refaz listagem completa (ou refaz conta específica)
            if (supplierId) {
              (async () => {
                const data = await handleGetAccountPayableBySupplier(
                  supplierId
                );
                setAccounts(data);
              })();
            }
          }}
        />
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Descrição</TableCell>
              <TableCell>Categoria</TableCell>
              <TableCell>Valor Original</TableCell>
              <TableCell>Valor Pago</TableCell>
              <TableCell>Emissão</TableCell>
              <TableCell>Vencimento</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Notas</TableCell>
              <TableCell>Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {accounts.map((account) => (
              <TableRow key={account.id}>
                <TableCell>{account.description}</TableCell>
                <TableCell>{account.category}</TableCell>
                <TableCell>
                  <Chip
                    icon={<ReceiptLong />}
                    label={`R$ ${account.originalAmount.toFixed(2)}`}
                    color="primary"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    icon={<Paid />}
                    label={`R$ ${account.paidAmount.toFixed(2)}`}
                    color={
                      account.paidAmount >= account.originalAmount
                        ? "success"
                        : "warning"
                    }
                  />
                </TableCell>
                <TableCell>{account.issueDate}</TableCell>
                <TableCell>{account.dueDate}</TableCell>
                <TableCell>
                  <Chip
                    label={
                      account.status === "OPEN"
                        ? "Aberto"
                        : account.status === "PARTIALLY_PAID"
                        ? "Parcialmente Paga"
                        : account.status === "PAID"
                        ? "Paga"
                        : account.status === "OVERDUE"
                        ? "Atrasada"
                        : account.status === "CANCELED"
                        ? "Cancelada"
                        : account.status
                    }
                    color={
                      account.status === "PAID"
                        ? "success"
                        : account.status === "PARTIALLY_PAID"
                        ? "warning"
                        : account.status === "OVERDUE"
                        ? "error"
                        : account.status === "CANCELED"
                        ? "default"
                        : "info"
                    }
                  />
                </TableCell>
                <TableCell>
                  {account.notes ? (
                    <Chip icon={<Info />} label={account.notes} color="info" />
                  ) : (
                    "-"
                  )}
                </TableCell>
                <TableCell>
                  <IconButton
                    onClick={() => openHistory(account.id)}
                    color="inherit"
                    title="Histórico"
                  >
                    <History />
                  </IconButton>
                  <IconButton
                    onClick={() => handleOpenPayment(account)}
                    color="success"
                    title="Registrar pagamento"
                    disabled={account.paidAmount >= account.originalAmount}
                  >
                    <Paid />
                  </IconButton>
                  <IconButton
                    onClick={() => handleEdit(account)}
                    color="primary"
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    onClick={() => handleDelete(account.id)}
                    color="error"
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
};

export default AccountPayable;
