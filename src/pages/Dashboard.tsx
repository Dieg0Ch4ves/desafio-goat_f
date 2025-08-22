import { AccountBalance, Add, Delete, Edit } from "@mui/icons-material";
import {
  Button,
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
import type { AxiosError } from "axios";
import { useEffect, useState } from "react";
import {
  handleDeleteSupplier,
  handleGetSupplierByUser,
} from "../api/suppliers";
import SupplierEdit from "../components/SupplierEdit";
import SupplierNew from "../components/SupplierNew";
import { useAuth } from "../hooks/useAuth";
import { useFeedback } from "../hooks/useFeedback";
import type { Supplier } from "../types/suppliers";
import { useNavigate } from "react-router-dom";

interface ErrorResponse {
  message?: string;
}

const Dashboard = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);

  const [editSpplier, setEditSpplier] = useState<Supplier | null>(null);

  const [openNew, setOpenNew] = useState(false);

  const [openEdit, setOpenEdit] = useState(false);

  const { user } = useAuth();

  const { showLoading, showToast } = useFeedback();

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchSuppliers() {
      try {
        showLoading(true);
        if (!user?.id) throw new Error("User ID is undefined");
        const data = await handleGetSupplierByUser(user.id);

        setSuppliers(data);
      } catch (error) {
        const axiosError = error as AxiosError<ErrorResponse>;
        showToast({
          title: "Erro!",
          message:
            axiosError.response?.data?.message || "Erro ao buscar fornecedores",
          type: "error",
        });
      } finally {
        showLoading(false);
      }
    }
    if (user?.id) fetchSuppliers();
  }, [user]);

  const handleEdit = (supplierEdit: Supplier) => {
    setEditSpplier(supplierEdit);
    setOpenEdit(true);
  };

  const handleDelete = async (supplierId: string) => {
    try {
      showLoading(true);
      const isDelete = confirm(
        "Tem certeza que deseja deletar este fornecedor?"
      );
      if (isDelete) {
        await handleDeleteSupplier(supplierId);
        showToast({
          title: "Sucesso!",
          message: "Fornecedor deletado com sucesso",
          type: "success",
        });

        setSuppliers((prev) =>
          prev.filter((supplier) => supplier.id !== supplierId)
        );
      }
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;
      showToast({
        title: "Erro!",
        message:
          axiosError.response?.data?.message || "Erro ao deletar fornecedor",
        type: "error",
      });
    } finally {
      showLoading(false);
    }
  };

  return (
    <Stack component={Paper} padding={2} spacing={2}>
      <Stack
        direction={"row"}
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h4" gutterBottom>
          Fornecedores
        </Typography>

        <Button
          onClick={() => setOpenNew(true)}
          variant="contained"
          color="success"
        >
          <Add />
        </Button>
      </Stack>

      <SupplierNew
        open={openNew}
        close={() => setOpenNew(false)}
        setSuppliers={setSuppliers}
      />

      {editSpplier && (
        <SupplierEdit
          open={openEdit}
          supllierToEdit={editSpplier!}
          close={() => setOpenEdit(false)}
          setSuppliers={setSuppliers}
        />
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nome</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>CNPJ/CPF</TableCell>
              <TableCell>Telefone</TableCell>
              <TableCell>Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {suppliers.map((supplier) => (
              <TableRow key={supplier.id}>
                <TableCell>{supplier.name}</TableCell>
                <TableCell>{supplier.taxId}</TableCell>
                <TableCell>{supplier.email}</TableCell>
                <TableCell>{supplier.phone}</TableCell>
                <TableCell>
                  <IconButton
                    onClick={() => navigate(`/accounts-payable/${supplier.id}`)}
                    color="info"
                  >
                    <AccountBalance />
                  </IconButton>
                  <IconButton
                    onClick={() => handleEdit(supplier)}
                    color="primary"
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    onClick={() => handleDelete(supplier.id)}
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

export default Dashboard;
