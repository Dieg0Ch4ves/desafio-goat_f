export type PaymentMethod = "PIX" | "BOLETO" | "TRANSFER" | "CASH" | "CARD";

export interface Payment {
  id: string;
  accountId: string;
  paymentDate: string;
  amount: number;
  method: PaymentMethod;
  note?: string | null;
  processedBy?: string;
}
