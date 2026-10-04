"use client";

import { useActionState } from "react";
import { recordRefund, type RefundFormState } from "@/app/admin/actions";
import { Button, ButtonLink } from "@/components/ui/Button";
import { paymentMethods } from "@/lib/payment-types";

const initial: RefundFormState = { error: null, fieldErrors: {} };

export function RefundForm({ applicationId }: { applicationId: string }) {
  const [state, action, pending] = useActionState(recordRefund, initial);

  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="applicationId" value={applicationId} />
      <div>
        <label htmlFor="amount" className="text-sm font-medium">
          Amount (INR)
        </label>
        <input id="amount" name="amount" className="field" inputMode="numeric" required />
        {state.fieldErrors.amount ? (
          <p className="mt-1.5 text-sm text-[#c43131]">{state.fieldErrors.amount}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor="method" className="text-sm font-medium">
          Method
        </label>
        <select id="method" name="method" className="field" defaultValue="PhonePe">
          {paymentMethods.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="reference" className="text-sm font-medium">
          Reference
        </label>
        <input id="reference" name="reference" className="field" placeholder="UPI / PhonePe ID" />
      </div>
      <div>
        <label htmlFor="notes" className="text-sm font-medium">
          Notes
        </label>
        <textarea id="notes" name="notes" rows={4} className="field min-h-24" />
      </div>
      {state.error ? (
        <p className="rounded-xl border border-[#c43131]/40 bg-[#c43131]/10 px-4 py-3 text-sm text-[#c43131]">
          {state.error}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Record refund"}
        </Button>
        <ButtonLink href={`/admin/applications/${applicationId}`} variant="secondary">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}
