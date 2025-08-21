import { Alert, Backdrop, CircularProgress, Snackbar } from "@mui/material";
import React, { useState } from "react";
import { FeedbackContext } from "../contexts/FeedbackContext";

type ToastType = "success" | "error" | "info";

interface Toast {
  type: ToastType;
  title: string;
  message: string;
}

export const FeedbackProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toast, setToast] = useState<Toast | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <FeedbackContext.Provider
      value={{
        showToast: setToast,
        showLoading: setLoading,
      }}
    >
      {children}
      <Backdrop open={loading} style={{ zIndex: 1300 }}>
        <CircularProgress color="inherit" />
        <span style={{ marginLeft: 16 }}>Carregando...</span>
      </Backdrop>
      {toast && (
        <Snackbar
          open={true}
          autoHideDuration={3000}
          onClose={() => setToast(null)}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <Alert
            onClose={() => setToast(null)}
            severity={toast.type}
            variant="filled"
            sx={{ width: "100%" }}
          >
            <strong>{toast.title}</strong>
            <div>{toast.message}</div>
          </Alert>
        </Snackbar>
      )}
    </FeedbackContext.Provider>
  );
};
