export type PaymentKind = "collected" | "refund";

export type Payment = {
  id: string;
  applicationId: string;
  kind: PaymentKind;
  amount: number;
  method: string;
  reference: string;
  notes: string;
  createdAt: string;
};

export const paymentKindLabels: Record<PaymentKind, string> = {
  collected: "Collected",
  refund: "Refund",
};

export const paymentMethods = ["PhonePe", "UPI", "Bank transfer", "Other"] as const;
