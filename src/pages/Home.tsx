import { Assessment } from "@mui/icons-material";
import PaidIcon from "@mui/icons-material/Paid";
import SecurityIcon from "@mui/icons-material/Security";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import {
  Box,
  Button,
  Divider,
  Fade,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: <PaidIcon color="primary" sx={{ fontSize: 40 }} />,
    title: "Controle Total",
    desc: "Gerencie todas suas contas a pagar em um só lugar, com notificações e relatórios automáticos.",
  },
  {
    icon: <TrendingUpIcon color="success" sx={{ fontSize: 40 }} />,
    title: "Visão Financeira",
    desc: "Acompanhe gráficos, estatísticas e tendências para tomar decisões melhores.",
  },
  {
    icon: <SecurityIcon color="secondary" sx={{ fontSize: 40 }} />,
    title: "Segurança",
    desc: "Seus dados protegidos com autenticação e criptografia de ponta.",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <Fade in timeout={600}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 2,
        }}
      >
        <Paper
          elevation={6}
          sx={{
            padding: 6,
            maxWidth: 700,
            borderRadius: 6,
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            background: "rgba(255,255,255,0.95)",
          }}
        >
          <Stack spacing={3} alignItems="center">
            <Box
              sx={{
                background: "linear-gradient(90deg, #1976d2 60%, #43a047 100%)",
                borderRadius: "50%",
                width: 90,
                height: 90,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mb: 2,
                boxShadow: "0 4px 16px rgba(33,150,243,0.15)",
              }}
            >
              <Assessment sx={{ fontSize: 60, color: "#fff" }} />
            </Box>
            <Typography
              variant="h2"
              align="center"
              sx={{
                fontWeight: 700,
                letterSpacing: 2,
                color: "#1976d2",
                textShadow: "1px 2px 8px #c3cfe2",
              }}
              gutterBottom
            >
              GoatPay
            </Typography>
            <Typography
              variant="h5"
              align="center"
              color="text.secondary"
              sx={{ fontWeight: 500 }}
              gutterBottom
            >
              Sistema de Controle de Contas a Pagar
            </Typography>
            <Divider sx={{ width: "80%" }} />
            <Typography
              variant="body1"
              align="center"
              sx={{
                marginBottom: 2,
                color: "#333",
                fontSize: 18,
                lineHeight: 1.6,
              }}
            >
              Organize, acompanhe e gerencie suas contas a pagar de forma
              simples, visual e eficiente. O <b>GoatPay</b> oferece uma solução
              moderna para o controle financeiro do seu negócio ou da sua vida
              pessoal, com tecnologia, segurança e praticidade.
            </Typography>
            <Stack
              direction="row"
              spacing={2}
              justifyContent="center"
              sx={{ mb: 2 }}
            >
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={() => navigate("/login")}
                sx={{ px: 4, fontWeight: 600 }}
              >
                Entrar
              </Button>
              <Button
                variant="outlined"
                color="primary"
                size="large"
                sx={{ px: 4, fontWeight: 600 }}
                component="a"
                href="https://github.com/Dieg0Ch4ves"
                target="_blank"
                rel="noopener noreferrer"
              >
                Saiba Mais
              </Button>
            </Stack>
            <Divider sx={{ width: "80%" }} />
            <Stack
              direction="row"
              spacing={4}
              justifyContent="center"
              sx={{ mt: 3 }}
            >
              {features.map((f, idx) => (
                <Box key={idx} sx={{ textAlign: "center", maxWidth: 180 }}>
                  {f.icon}
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, mt: 1 }}
                  >
                    {f.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {f.desc}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Stack>
        </Paper>
      </Box>
    </Fade>
  );
};

export default Home;
