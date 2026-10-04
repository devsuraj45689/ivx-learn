"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { submitApplication, type ApplyState } from "@/app/actions/apply";
import { Button, ButtonLink } from "@/components/ui/Button";
import { TrustLine } from "@/components/ui/TrustLine";
import { applyCtaLong } from "@/data/site";
import { clampIndiaMobile, indiaMobileError } from "@/lib/india-mobile";
import { track } from "@/lib/analytics";

const initial: ApplyState = { error: null, fieldErrors: {} };

function Req() {
  return (
    <span className="req" aria-hidden>
      *
    </span>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-error" role="alert">
      {message}
    </p>
  );
}

export function ApplyForm({ defaultCourse }: { defaultCourse?: string }) {
  const [state, action, pending] = useActionState(submitApplication, initial);
  const [whatsapp, setWhatsapp] = useState("");
  const [whatsappTouched, setWhatsappTouched] = useState(false);
  const whatsappMessage = indiaMobileError(
    whatsapp,
    whatsappTouched || Boolean(state.fieldErrors.whatsapp),
  );

  useEffect(() => {
    track("application_started", { course: defaultCourse ?? "none" });
  }, [defaultCourse]);

  useEffect(() => {
    if (state.error) track("application_failed");
  }, [state.error]);

  return (
    <form action={action} className="relative space-y-8" noValidate>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset className="rounded-2xl border border-line bg-elevated p-5 sm:p-7">
        <legend className="px-1 text-base font-semibold tracking-tight">About you</legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="name" className="text-base font-medium">
              Name <Req />
            </label>
            <input
              id="name"
              className="field"
              name="name"
              autoComplete="name"
              required
              aria-invalid={Boolean(state.fieldErrors.name)}
              aria-describedby={state.fieldErrors.name ? "name-error" : undefined}
            />
            <FieldError id="name-error" message={state.fieldErrors.name} />
          </div>

          <div>
            <label htmlFor="whatsapp" className="text-base font-medium">
              WhatsApp number <Req />
            </label>
            <div
              className="field flex items-center gap-2"
              aria-invalid={Boolean(whatsappMessage)}
            >
              <span className="shrink-0 text-muted" aria-hidden>
                +91
              </span>
              <input
                id="whatsapp"
                className="min-w-0 flex-1 border-0 bg-transparent p-0 text-[1.0625rem] leading-[1.5] text-paper outline-none"
                name="whatsapp"
                type="text"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="9876543210"
                pattern="[5-9][0-9]{9}"
                value={whatsapp}
                required
                aria-invalid={Boolean(whatsappMessage)}
                aria-describedby={whatsappMessage ? "whatsapp-hint whatsapp-error" : "whatsapp-hint"}
                onBlur={() => setWhatsappTouched(true)}
                onChange={(event) => setWhatsapp(clampIndiaMobile(event.target.value))}
              />
            </div>
            <p id="whatsapp-hint" className="sr-only">
              10 digits only, starting with 5, 6, 7, 8, or 9. No spaces or special characters.
            </p>
            <FieldError id="whatsapp-error" message={whatsappMessage} />
          </div>

          <div>
            <label htmlFor="email" className="text-base font-medium">
              Email <Req />
            </label>
            <input
              id="email"
              className="field"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(state.fieldErrors.email)}
              aria-describedby={state.fieldErrors.email ? "email-error" : undefined}
            />
            <FieldError id="email-error" message={state.fieldErrors.email} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="experienceLevel" className="text-base font-medium">
              Current level <Req />
            </label>
            <select
              id="experienceLevel"
              className="field"
              name="experienceLevel"
              defaultValue=""
              required
              aria-invalid={Boolean(state.fieldErrors.experienceLevel)}
              aria-describedby={state.fieldErrors.experienceLevel ? "level-error" : undefined}
            >
              <option value="" disabled>
                Select
              </option>
              <option value="student">Student developer</option>
              <option value="react">Frontend developer</option>
              <option value="working">Working developer</option>
              <option value="other">Other</option>
            </select>
            <FieldError id="level-error" message={state.fieldErrors.experienceLevel} />
          </div>
        </div>
      </fieldset>

      <fieldset className="rounded-2xl border border-line bg-elevated p-5 sm:p-7">
        <legend className="px-1 text-base font-semibold tracking-tight">Your goal</legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="course" className="text-base font-medium">
              What do you want from the cohort? <Req />
            </label>
            <select
              id="course"
              className="field"
              name="course"
              defaultValue={defaultCourse ?? ""}
              required
              aria-invalid={Boolean(state.fieldErrors.course)}
              aria-describedby={state.fieldErrors.course ? "course-error" : undefined}
              onChange={(event) =>
                track("program_selected", { course: event.target.value || "none" })
              }
            >
              <option value="" disabled>
                Choose a path
              </option>
              <option value="30-day-ai-saas">Build and ship one AI SaaS — 30 days</option>
              <option value="ai-product-engineer">
                Develop deeper product-engineering skills — 90 days
              </option>
              <option value="unsure">Not sure yet — help me choose</option>
            </select>
            <FieldError id="course-error" message={state.fieldErrors.course} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="weeklyCommitment" className="text-base font-medium">
              Time commitment <Req />
            </label>
            <p className="type-sub mt-0.5 text-muted">How much time can you dedicate each week?</p>
            <select
              id="weeklyCommitment"
              className="field"
              name="weeklyCommitment"
              defaultValue=""
              required
              aria-invalid={Boolean(state.fieldErrors.weeklyCommitment)}
              aria-describedby={state.fieldErrors.weeklyCommitment ? "weekly-error" : undefined}
            >
              <option value="" disabled>
                Select
              </option>
              <option value="3–5 hours">3–5 hours</option>
              <option value="5–8 hours">5–8 hours</option>
              <option value="8–12 hours">8–12 hours</option>
              <option value="12+ hours">12+ hours</option>
            </select>
            <FieldError id="weekly-error" message={state.fieldErrors.weeklyCommitment} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="goal" className="text-base font-medium">
              What do you want to ship? <Req />
            </label>
            <p className="type-sub mt-0.5 text-muted">One or two sentences. We will ask the rest on WhatsApp.</p>
            <textarea
              id="goal"
              className="field min-h-28"
              name="goal"
              rows={4}
              required
              aria-invalid={Boolean(state.fieldErrors.goal)}
              aria-describedby={state.fieldErrors.goal ? "goal-error" : undefined}
            />
            <FieldError id="goal-error" message={state.fieldErrors.goal} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="github" className="text-base font-medium">
              GitHub <span className="font-normal text-muted">(optional)</span>
            </label>
            <input id="github" className="field" name="github" placeholder="https://" />
          </div>
        </div>
      </fieldset>

      <div>
        <label className="type-sub flex cursor-pointer gap-3 text-muted">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            className="mt-1 size-4 shrink-0 accent-[var(--accent)]"
            required
            aria-invalid={Boolean(state.fieldErrors.consent)}
            aria-describedby={state.fieldErrors.consent ? "consent-error" : undefined}
          />
          <span>
            You can message this WhatsApp number and email about my application. I have read the{" "}
            <Link href="/privacy" className="text-paper underline decoration-line underline-offset-4">
              Privacy Policy
            </Link>
            . Applying is not a seat and not a payment.
          </span>
        </label>
        <FieldError id="consent-error" message={state.fieldErrors.consent} />
      </div>

      {state.error ? (
        <p className="rounded-xl border border-error/40 bg-error/10 px-4 py-3 text-sm text-error" role="alert">
          {state.error} Each message below names the field to fix. If this keeps happening, talk
          to us and we will help you apply.
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto">
          {pending ? "Submitting…" : applyCtaLong}
        </Button>
        <ButtonLink href="/talk" variant="ghost">
          Prefer to enquire first? Talk to us
        </ButtonLink>
      </div>
      <TrustLine className="type-fine text-muted" />
    </form>
  );
}
