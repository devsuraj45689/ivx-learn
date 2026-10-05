import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courses, getCourse } from "@/data/courses";
import {
  deliverableCards30,
  deliverableCards90,
  outcomeGroups30,
  outcomeGroups90,
  outcomes90Intro,
} from "@/data/curriculum";
import { CourseCurriculum } from "@/components/courses/CourseCurriculum";
import { BuildStack } from "@/components/sections/BuildStack";
import { Instructor } from "@/components/sections/Instructor";
import { GraphicFrame } from "@/components/graphics/GraphicFrame";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon, WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { TrustLine } from "@/components/ui/TrustLine";
import { TrackView } from "@/components/analytics/TrackView";
import { applyCtaLong, pricingNote, site } from "@/data/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ComparePrompt, PathSwitch } from "@/components/courses/ProgramCompare";
import { Accordion } from "@/components/ui/Accordion";
import { StepIcon } from "@/components/graphics/StepIcon";

type Props = PageProps<"/courses/[slug]">;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course" };
  return {
    title: course.seoTitle.replace(" | IVX Learn", ""),
    description: course.seoDescription,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      title: course.seoTitle,
      description: course.seoDescription,
    },
  };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const is90 = course.slug === "ai-product-engineer";
  const outcomeGroups = is90 ? outcomeGroups90 : outcomeGroups30;
  const deliverables = is90 ? deliverableCards90 : deliverableCards30;
  const facts = [
    { label: "Duration", value: course.duration },
    { label: "Sessions", value: "2 live / week · 2 hours" },
    { label: "Format", value: "Google Meet + WhatsApp" },
  ];

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.shortName,
    description: course.seoDescription,
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }} />
      <TrackView event="course_view" slug={course.slug} />
      <section className="px-5 pt-14 pb-24 sm:px-8 sm:pt-20 sm:pb-28 xl:pb-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="kicker text-accent">{course.positioning}</p>
            <p className="pill mt-3 bg-elevated text-paper">{course.eyebrow}</p>
            <h1 className="type-h1 mt-4 max-w-xl tracking-tight sm:text-[3rem]">
              {course.title}
            </h1>
            <p className="type-body mt-5 max-w-xl text-lg leading-8 text-muted">{course.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {facts.map((fact) => (
                <p key={fact.label} className="pill bg-elevated text-paper">
                  <span className="text-muted">{fact.label}:</span> {fact.value}
                </p>
              ))}
            </div>
            <p className="type-sub mt-4 max-w-xl text-muted">{course.level}</p>
            <div className="lift-card mt-6 max-w-xl rounded-2xl border border-line bg-elevated p-5">
              <p className="type-meta text-paper">Before you apply</p>
              <ul className="type-sub mt-3 space-y-2 text-muted">
                <li>Some programming or web experience. This is not a first lesson in coding.</li>
                <li>
                  You do not need to already know React, Next.js, or TypeScript.
                  {is90
                    ? " They show up as tools inside the product work."
                    : " Week 2 uses them as tools while you build."}
                </li>
                <li>Plan for build time between the two live sessions each week.</li>
              </ul>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`/apply?course=${course.slug}`}>{applyCtaLong}</ButtonLink>
              <WhatsAppLink
                variant="secondary"
                message={course.whatsappMessage}
                eventSource={`course_${course.slug}`}
              >
                <WhatsAppIcon />
                Talk to us
              </WhatsAppLink>
            </div>
            <ComparePrompt className="mt-4 max-w-xl" />
          </div>
          <GraphicFrame
            src={is90 ? "/graphics/live-ai-cohort.png" : "/graphics/hero-ai-studio.png"}
            alt={
              is90
                ? "Live product-engineering workspace: architecture, AI, and a product in progress"
                : "AI product studio: a live SaaS dashboard with architecture overlays"
            }
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </section>

      <Section>
        <SectionHeading>Curriculum</SectionHeading>
        <p className="mt-4 max-w-2xl text-muted">
          The path is product engineering. The technologies are the tools used to build the
          product.
        </p>
        <div className="mt-8">
          <CourseCurriculum slug={course.slug} outcome={course.outcome} />
        </div>
      </Section>

      <Section className="border-t border-line">
        <BuildStack slug={course.slug} />
      </Section>

      <Section className="border-t border-line">
        <h2 className="type-h2 tracking-tight">You will be able to</h2>
        {is90 ? <p className="type-sub mt-3 max-w-2xl text-muted">{outcomes90Intro}</p> : null}
        <div className={`mt-8 grid gap-4 sm:grid-cols-2 ${is90 ? "lg:grid-cols-2" : "lg:grid-cols-3"}`}>
          {outcomeGroups.map((group) => (
            <div key={group.title} className="lift-card rounded-2xl border border-line bg-elevated p-5">
              <h3 className="type-h3 tracking-tight">{group.title}</h3>
              <ul className="type-sub mt-4 space-y-2 text-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-line">
        <h2 className="type-h2 tracking-tight">What you leave with</h2>
        <p className="type-sub mt-3 max-w-2xl text-muted">Artifacts from the product you build in this program.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((item) => (
            <article key={item.title} className="lift-card rounded-2xl border border-line bg-elevated p-5">
              <span className="inline-flex size-10 items-center justify-center rounded-full border border-accent/40 bg-accent-soft text-accent">
                <StepIcon name={artifactIcon(item.title)} className="size-5" />
              </span>
              <h3 className="type-h3 mt-4 tracking-tight">{item.title}</h3>
              <p className="type-sub mt-2 text-muted">{item.body}</p>
            </article>
          ))}
        </div>
        <PathSwitch slug={course.slug} />
      </Section>

      <Section className="border-t border-line">
        <SectionHeading>Before you join</SectionHeading>
        <p className="mt-4 max-w-2xl text-muted">
          Short answers for this program. The full FAQ is linked in the footer.
        </p>
        <div className="mt-8">
          <Accordion items={courseFaqs(is90)} analyticsEvent="faq_open" />
        </div>
      </Section>

      <Section className="border-t border-line">
        <SectionHeading>Cohort format</SectionHeading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="lift-card rounded-2xl border border-line bg-elevated p-5 sm:col-span-2">
            <p className="type-meta text-paper">Pricing</p>
            <p className="type-body mt-2 text-paper">{pricingNote}</p>
            <p className="type-sub mt-2 text-muted">
              Applying is free. There is no public fee on this page because the first cohort is
              priced after we confirm the path and the seat. Payment happens only after that
              confirmation, in writing.
            </p>
          </div>
          <div className="lift-card rounded-2xl border border-line bg-elevated p-5">
            <p className="type-meta text-paper">Start</p>
            <p className="type-sub mt-2 text-muted">{course.batch.start}</p>
          </div>
          <div className="lift-card rounded-2xl border border-line bg-elevated p-5">
            <p className="type-meta text-paper">Schedule</p>
            <p className="type-sub mt-2 text-muted">{course.batch.schedule}</p>
          </div>
          <div className="lift-card rounded-2xl border border-line bg-elevated p-5">
            <p className="type-meta text-paper">Build time</p>
            <p className="type-sub mt-2 text-muted">{course.batch.weeklyCommitment}</p>
          </div>
          <div className="lift-card rounded-2xl border border-line bg-elevated p-5">
            <p className="type-meta text-paper">Batch size</p>
            <p className="type-sub mt-2 text-muted">{course.batch.size}</p>
          </div>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {course.included.map((item) => (
            <li key={item} className="pill text-muted">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/apply?course=${course.slug}`}>{applyCtaLong}</ButtonLink>
          <WhatsAppLink variant="secondary" message={course.whatsappMessage} eventSource={`course_${course.slug}_format`}>
            <WhatsAppIcon />
            Talk to us
          </WhatsAppLink>
        </div>
        <TrustLine className="type-fine mt-6 max-w-2xl text-muted" />
      </Section>

      <Section className="border-t border-line">
        <Instructor embedded />
      </Section>
    </>
  );
}

function artifactIcon(title: string) {
  const value = title.toLowerCase();
  if (value.includes("prd")) return "doc";
  if (value.includes("ui") || value.includes("ux")) return "flow";
  if (value.includes("github") || value.includes("code")) return "code";
  if (value.includes("ai")) return "spark";
  if (value.includes("architect") || value.includes("system")) return "layers";
  if (value.includes("deploy")) return "rocket";
  if (value.includes("demo") || value.includes("case") || value.includes("portfolio")) return "check";
  return "loop";
}

function courseFaqs(is90: boolean) {
  return [
    {
      q: "What happens if I miss a live session?",
      a: "Tell us on WhatsApp before the session if you can. The cohort is small, so we can point you to the assignment and what to build next. Live sessions are the class. A recording is not a substitute.",
    },
    {
      q: "Do I need a paid AI API key?",
      a: "You use AI APIs as part of the product. We confirm what access the cohort needs before sessions start. This website does not collect API keys.",
    },
    {
      q: "What is the weekly time commitment outside live sessions?",
      a: is90
        ? "The first cohort meets twice a week for two hours. Plan for engineering and product work between those sessions. On the application, tell us whether that is closer to 3–5, 5–8, 8–12, or 12+ hours a week."
        : "The first cohort meets twice a week for two hours. Plan for build time between those sessions. On the application, tell us whether that is closer to 3–5, 5–8, 8–12, or 12+ hours a week.",
    },
    {
      q: "Do I need to know React before I start?",
      a: "No. Some programming or web experience is the baseline. React, Next.js, and TypeScript are tools inside the build, not a separate prerequisite course.",
    },
  ];
}
