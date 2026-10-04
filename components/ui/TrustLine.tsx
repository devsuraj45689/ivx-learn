import Link from "next/link";
import { pricingNote } from "@/data/site";

export function TrustLine({ className = "type-fine mt-4 max-w-lg text-muted" }: { className?: string }) {
  return (
    <p className={className}>
      {pricingNote} Payment happens only after your seat is confirmed.{" "}
      <Link href="/privacy" className="text-paper underline decoration-line underline-offset-4 hover:text-accent">
        Privacy
      </Link>
      {" · "}
      <Link href="/refund" className="text-paper underline decoration-line underline-offset-4 hover:text-accent">
        Refund terms
      </Link>
    </p>
  );
}
