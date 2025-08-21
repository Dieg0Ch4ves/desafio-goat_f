import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import type { ReactNode } from "react";
import { Backdrop, CircularProgress } from "@mui/material";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user, token, loading } = useAuth();

  if (loading) {
    return (
      <Backdrop open={true} style={{ zIndex: 1 }}>
        <CircularProgress color="inherit" />
      </Backdrop>
    );
  }

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
