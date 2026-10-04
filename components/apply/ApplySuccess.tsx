"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { track } from "@/lib/analytics";

export function ApplySuccess() {
  useEffect(() => {
    track("application_submitted");
  }, []);

  return (
    <section className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-xl">
        <h1 className="type-h1 tracking-tight sm:text-[3rem]">
          You&apos;re on the list.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">
          Thanks for applying to the IVX Learn founding cohort. We&apos;ll review your application
          and continue with you on WhatsApp.
        </p>
        <p className="mt-4 text-base leading-7 text-paper">
          If you&apos;re shortlisted, we&apos;ll discuss the program, batch schedule and first-cohort
          pricing before enrollment.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppLink
            eventSource="apply_success"
            variant="primary"
            message="Hi IVX Learn — I just submitted an application and want to continue on WhatsApp."
          >
            Continue on WhatsApp
          </WhatsAppLink>
          <ButtonLink href="/" variant="secondary">
            Back to IVX Learn
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
