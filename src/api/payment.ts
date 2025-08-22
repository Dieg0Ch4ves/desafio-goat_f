import type { Payment } from "../types/payment";
import api from "./client";

export async function handleCreatePayment(
  payload: Omit<Payment, "id" | "processedBy">
) {
  const { data } = await api.post<Payment>("/payments", payload);
  return data;
}

export async function handleGetPaymentsByAccount(accountId: string) {
  const { data } = await api.get<Payment[]>("/payments", {
    params: { accountId },
  });
  return data;
}

export async function handleDeletePayment(paymentId: string) {
  await api.delete(`/payments/${paymentId}`);
}
