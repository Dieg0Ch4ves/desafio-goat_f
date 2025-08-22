import { Assessment } from "@mui/icons-material";
import { Stack } from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const Navbar = () => {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  return (
    <AppBar
      sx={{ borderRadius: "10px", backgroundColor: "rgba(25, 118, 210, 0.85)" }}
      position="static"
    >
      <Stack
        component={Toolbar}
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Stack
          component={Button}
          color={"inherit"}
          variant="text"
          onClick={() => navigate("/")}
          direction={"row"}
          spacing={2}
          alignItems={"center"}
        >
          <Assessment sx={{ fontSize: "2rem" }} />
          <Typography variant="h3" sx={{ flexGrow: 1 }}>
            GoatPay
          </Typography>
        </Stack>

        {!user ? (
          <Stack direction={"row"} spacing={2} alignItems={"center"}>
            <Button color="inherit" onClick={() => navigate("/register")}>
              Cadastrar
            </Button>

            <Button color="inherit" onClick={() => navigate("/login")}>
              Entrar
            </Button>
          </Stack>
        ) : (
          <Stack direction={"row"} spacing={2} alignItems={"center"}>
            <Typography variant="body1">
              Olá, {user.name.split(" ")[0]}
            </Typography>

            <Button color="inherit" onClick={logout}>
              Sair
            </Button>
          </Stack>
        )}
      </Stack>
    </AppBar>
  );
};

export default Navbar;
