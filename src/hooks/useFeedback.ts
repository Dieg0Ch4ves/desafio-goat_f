import { useContext } from "react";
import { FeedbackContext } from "../contexts/FeedbackContext";

export const useFeedback = () => useContext(FeedbackContext);
