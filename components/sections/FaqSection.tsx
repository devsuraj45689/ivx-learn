"use client";

import { useId, useState } from "react";
import { faqGroups } from "@/data/faq";
import { Accordion } from "@/components/ui/Accordion";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

type FaqGroupId = (typeof faqGroups)[number]["id"];

export function FaqSection() {
  const [active, setActive] = useState<FaqGroupId>(faqGroups[0].id);
  const group = faqGroups.find((item) => item.id === active) ?? faqGroups[0];
  const tabBase = useId();
  const panelId = `${tabBase}-panel`;

  return (
    <Section id="faq">
      <Eyebrow>FAQ</Eyebrow>
      <SectionHeading>Straight answers.</SectionHeading>
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="FAQ topics">
        {faqGroups.map((item, index) => {
          const selected = item.id === active;
          const tabId = `${tabBase}-${item.id}`;
          return (
            <button
              key={item.id}
              type="button"
              id={tabId}
              role="tab"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              className={`pill cursor-pointer ${
                selected
                  ? "border-paper bg-paper text-ink"
                  : "border-line bg-transparent text-paper hover:border-line-strong"
              }`}
              onClick={() => setActive(item.id)}
              onKeyDown={(event) => {
                if (
                  event.key !== "ArrowRight" &&
                  event.key !== "ArrowLeft" &&
                  event.key !== "Home" &&
                  event.key !== "End"
                ) {
                  return;
                }
                event.preventDefault();
                const last = faqGroups.length - 1;
                const nextIndex =
                  event.key === "Home"
                    ? 0
                    : event.key === "End"
                      ? last
                      : (index + (event.key === "ArrowRight" ? 1 : -1) + faqGroups.length) %
                        faqGroups.length;
                const next = faqGroups[nextIndex];
                setActive(next.id);
                document.getElementById(`${tabBase}-${next.id}`)?.focus();
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div id={panelId} className="mt-8" role="tabpanel" aria-labelledby={`${tabBase}-${active}`}>
        <Accordion key={active} items={[...group.items]} analyticsEvent="faq_open" />
      </div>
      <div className="mt-10">
        <p className="text-muted">Still have questions?</p>
        <div className="mt-3">
          <WhatsAppLink
            variant="secondary"
            eventSource="faq"
            message="Hi IVX Learn — I have a question about the programs."
          >
            Chat with us
          </WhatsAppLink>
        </div>
      </div>
    </Section>
  );
}
