import { ArrowBack, Person, PersonAdd } from "@mui/icons-material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
  Button,
  Divider,
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { AxiosError } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useFeedback } from "../hooks/useFeedback";

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
}

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  role?: string;
}

interface ErrorResponse {
  message?: string;
}

const Register = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "ADMIN",
  });
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register } = useAuth();

  const { showToast } = useFeedback();

  const navigate = useNavigate();

  const handleClickShowPassword = () => setShowPassword((prev) => !prev);

  const handleClickShowConfirmPassword = () =>
    setShowConfirmPassword((prev) => !prev);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const tempErrors: RegisterErrors = {};
    if (!formData.name) tempErrors.name = "Nome é obrigatório.";
    if (!formData.email) tempErrors.email = "E-mail é obrigatório.";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      tempErrors.email = "E-mail inválido.";
    if (!formData.password) tempErrors.password = "Senha obrigatória.";
    else if (formData.password.length < 6)
      tempErrors.password = "Mínimo de 6 caracteres.";
    if (formData.confirmPassword !== formData.password)
      tempErrors.confirmPassword = "As senhas não coincidem.";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      try {
        await register(formData);
        showToast({
          title: "Sucesso!",
          message: "Cadastro realizado com sucesso!",
          type: "success",
        });
        navigate("/login");
      } catch (error) {
        const axiosError = error as AxiosError<ErrorResponse>;
        showToast({
          title: "Erro!",
          message: axiosError.message || "Erro ao cadastrar.",
          type: "error",
        });
      }
    }
  };

  return (
    <Stack
      component={Paper}
      elevation={5}
      borderRadius={3}
      padding={2}
      spacing={2}
      maxWidth={600}
      width={"100%"}
      alignSelf={"center"}
      alignItems="center"
    >
      <IconButton
        onClick={() => navigate(-1)}
        size="large"
        sx={{ alignSelf: "start" }}
      >
        <ArrowBack sx={{ fontSize: "2rem" }} />
      </IconButton>

      <Stack>
        <Person sx={{ width: "80px", height: "80px" }} />
      </Stack>

      <Typography variant="h5" fontWeight="bold">
        Crie sua conta
      </Typography>
      <Typography variant="body2" color="textSecondary">
        Registre-se para acessar controle de contas a pagar
      </Typography>

      <form onSubmit={handleSubmit} style={{ width: "100%" }}>
        <Stack spacing={2}>
          <TextField
            label="Nome"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
          />
          <TextField
            label="E-mail"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            fullWidth
          />
          <FormControl fullWidth error={!!errors.password}>
            <OutlinedInput
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Digite sua senha"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton onClick={handleClickShowPassword} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
            {errors.password && (
              <FormHelperText>{errors.password}</FormHelperText>
            )}
          </FormControl>
          <FormControl fullWidth error={!!errors.confirmPassword}>
            <OutlinedInput
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirme sua senha"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleClickShowConfirmPassword}
                    edge="end"
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
            {errors.confirmPassword && (
              <FormHelperText>{errors.confirmPassword}</FormHelperText>
            )}
          </FormControl>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            startIcon={<PersonAdd />}
            sx={{ mt: 2, py: 1.5, fontSize: "1rem" }}
          >
            Cadastrar
          </Button>
        </Stack>
      </form>

      <Stack alignItems="center" spacing={1} mt={2} width="100%">
        <Divider flexItem sx={{ width: "100%" }} />
        <Typography variant="body2">
          Já possui uma conta?{" "}
          <a
            href="/login"
            style={{
              textDecoration: "none",
              color: "#1976d2",
              fontWeight: "bold",
            }}
          >
            Faça login
          </a>
        </Typography>
      </Stack>
    </Stack>
  );
};

export default Register;
