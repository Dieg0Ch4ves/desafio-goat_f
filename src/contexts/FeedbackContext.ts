import { createContext } from "react";

type ToastType = "success" | "error" | "info";

interface Toast {
  type: ToastType;
  title: string;
  message: string;
}

interface FeedbackContextProps {
  showToast: (toast: Toast) => void;
  showLoading: (show: boolean) => void;
}

export const FeedbackContext = createContext<FeedbackContextProps>({
  showToast: () => {},
  showLoading: () => {},
});
