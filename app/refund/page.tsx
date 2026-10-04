import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  alternates: { canonical: "/refund" },
};

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">Refund Policy</h1>
      <p className="type-fine mt-6 text-muted">Last updated: September 2026</p>
      <div className="mt-8 space-y-4 text-muted leading-7">
        <p>These rules apply unless a later written note for your batch says otherwise.</p>
        <ul className="list-disc space-y-3 pl-5">
          <li>Nothing is due until we confirm a seat and send payment details in our WhatsApp thread.</li>
          <li>If we cancel the cohort before it starts, you get a full refund of fees paid for that cohort.</li>
          <li>
            After the first live session of your batch, fees are not refundable because the seat
            cannot be resold mid-cohort.
          </li>
          <li>
            If we never start your batch on the dates we confirmed in writing, you may choose a
            later batch or a full refund.
          </li>
          <li>
            Do not pay a QR code or UPI ID that did not come from {site.name} on that same
            conversation thread.
          </li>
        </ul>
        <p>
          Need a copy of what you accepted? Email {site.email} with your WhatsApp number and
          batch. Also see{" "}
          <Link href="/terms" className="text-paper underline decoration-line underline-offset-4">
            Terms
          </Link>
          .
        </p>
      </div>
    </article>
  );
}
