import type { Payment } from "@/lib/payment-types";

export const seedPayments: Payment[] = [
  {
    id: "pay-collected-meera",
    applicationId: "seed-paid-01",
    kind: "collected",
    amount: 34900,
    method: "PhonePe",
    reference: "PPE-230926-8812",
    notes: "90-day program. Screenshot on WhatsApp.",
    createdAt: "2026-09-23T10:15:00.000Z",
  },
  {
    id: "pay-collected-rohit",
    applicationId: "seed-inbatch-01",
    kind: "collected",
    amount: 14900,
    method: "UPI",
    reference: "UPI-010926-4410",
    notes: "30-day program. Added to batch after payment.",
    createdAt: "2026-09-01T08:40:00.000Z",
  },
  {
    id: "pay-collected-sana",
    applicationId: "seed-rejected-01",
    kind: "collected",
    amount: 14900,
    method: "PhonePe",
    reference: "PPE-150926-2291",
    notes: "Paid before fit call. Not a match for either program.",
    createdAt: "2026-09-15T14:02:00.000Z",
  },
  {
    id: "pay-refund-sana",
    applicationId: "seed-rejected-01",
    kind: "refund",
    amount: 14900,
    method: "PhonePe",
    reference: "REF-160926-2291",
    notes: "Full refund after reject. Same-day PhonePe reversal.",
    createdAt: "2026-09-16T09:10:00.000Z",
  },
];
