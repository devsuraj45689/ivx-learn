"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { applyCtaLong, exploreCta } from "@/data/site";
import { track } from "@/lib/analytics";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-shell">
        <div className="hero-deco" aria-hidden>
          <Image
            src="/graphics/ai-learn-nodes.png"
            alt=""
            width={448}
            height={448}
            className="size-full object-contain"
          />
        </div>
        <div className="hero-frame">
          <div>
            <p className="kicker mb-4 text-accent">Live product-engineering programs</p>
            <h1 className="type-h1 max-w-xl tracking-tight text-balance">
              Stop Learning in Isolation. Start Building Real Products.
            </h1>
            <p className="type-body mt-6 max-w-lg text-muted">
              Live cohorts where developers learn product engineering by building and shipping
              real software — from the problem through architecture, AI, testing, deployment and
              iteration.
            </p>
            <div className="hero-actions mt-8">
              <ButtonLink href="/apply" size="lg" onClick={() => track("hero_cta_click", { cta: "apply" })}>
                {applyCtaLong}
              </ButtonLink>
              <ButtonLink
                href="/#courses"
                variant="secondary"
                size="lg"
                className="border-line-strong bg-elevated"
                onClick={() => track("hero_cta_click", { cta: "courses" })}
              >
                {exploreCta}
              </ButtonLink>
            </div>
            <p className="pill mt-6 max-w-full border-line-strong bg-elevated font-medium text-paper">
              Live cohort · Small batch · 2 sessions/week · Google Meet + WhatsApp
            </p>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-frame card-shadow">
              <Image
                src="/graphics/hero-ai-studio.png"
                alt="AI product studio: a live SaaS dashboard with architecture and neural-network overlays"
                fill
                priority
                sizes="(min-width: 56rem) 40vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <p className="mt-3 text-base text-muted">
              PRD, architecture, AI integration, and a launch you can demo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
