import { FormControl, Stack, TextField } from "@mui/material";
import type { ISupplierForm } from "../../types/suppliers";

interface SupplierFormProps {
  supplier: ISupplierForm;
  setSupplier: React.Dispatch<React.SetStateAction<ISupplierForm>>;
}

const SupplierForm = (props: SupplierFormProps) => {
  const { supplier, setSupplier } = props;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSupplier({ ...supplier, [e.target.name]: e.target.value });
  };

  return (
    <Stack spacing={2}>
      <Stack direction={"row"} spacing={2} alignItems={"center"}>
        <FormControl>
          <TextField
            label="Nome do Fornecedor"
            name="name"
            value={supplier.name}
            onChange={handleInputChange}
          />
        </FormControl>

        <FormControl>
          <TextField
            label="CNPJ/CPF"
            name="taxId"
            value={supplier.taxId}
            onChange={handleInputChange}
          />
        </FormControl>
      </Stack>

      <Stack direction={"row"} spacing={2} alignItems={"center"}>
        <FormControl>
          <TextField
            label="E-mail do Fornecedor"
            name="email"
            value={supplier.email}
            onChange={handleInputChange}
          />
        </FormControl>

        <FormControl>
          <TextField
            label="Telefone do Fornecedor"
            name="phone"
            value={supplier.phone}
            onChange={handleInputChange}
          />
        </FormControl>
      </Stack>
    </Stack>
  );
};

export default SupplierForm;
