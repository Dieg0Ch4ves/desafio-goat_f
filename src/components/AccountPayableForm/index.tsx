import {
  FormControl,
  MenuItem,
  Select,
  Stack,
  TextField,
  type SelectChangeEvent,
} from "@mui/material";
import type { IAccountPayableForm } from "../../types/accountPayable";

interface AccountPayableFormProps {
  account: IAccountPayableForm;
  setAccount: React.Dispatch<React.SetStateAction<IAccountPayableForm>>;
}

const AccountPayableForm = (props: AccountPayableFormProps) => {
  const { account, setAccount } = props;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAccount({ ...account, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const name = e.target.name as string;
    setAccount({ ...account, [name]: e.target.value as string });
  };

  return (
    <Stack spacing={2}>
      <FormControl>
        <TextField
          label="Descrição"
          name="description"
          value={account.description}
          onChange={handleInputChange}
        />
      </FormControl>
      <FormControl>
        <TextField
          label="Categoria"
          name="category"
          value={account.category}
          onChange={handleInputChange}
        />
      </FormControl>
      <FormControl>
        <TextField
          label="Quantia Original"
          type="number"
          name="originalAmount"
          value={account.originalAmount}
          onChange={handleInputChange}
        />
      </FormControl>
      <FormControl>
        <TextField
          label="Quantia Paga"
          type="number"
          name="paidAmount"
          value={account.paidAmount}
          onChange={handleInputChange}
        />
      </FormControl>
      <FormControl>
        <TextField
          label="Data de Emissão"
          type="date"
          name="issueDate"
          value={account.issueDate}
          onChange={handleInputChange}
        />
      </FormControl>
      <FormControl>
        <TextField
          label="Data de Vencimento"
          type="date"
          name="dueDate"
          value={account.dueDate}
          onChange={handleInputChange}
        />
      </FormControl>
      <FormControl>
        <label htmlFor="">Status</label>
        <Select
          name="status"
          value={account.status}
          onChange={handleSelectChange}
        >
          <MenuItem value={"OPEN"}>Aberto</MenuItem>
          <MenuItem value={"PARTIALLY_PAID"}>Parcialmente Paga</MenuItem>
          <MenuItem value={"PAID"}>Paga</MenuItem>
          <MenuItem value={"OVERDUE"}>Atrasada</MenuItem>
          <MenuItem value={"CANCELED"}>Cancelada</MenuItem>
        </Select>
      </FormControl>
      <FormControl>
        <TextField
          label="Descrição"
          name="notes"
          value={account.notes}
          onChange={handleInputChange}
          multiline
          minRows={4}
        />
      </FormControl>
    </Stack>
  );
};

export default AccountPayableForm;
