import { aiTopics, aiWorkflow } from "@/data/site";
import { GraphicFrame } from "@/components/graphics/GraphicFrame";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function AiEngineering() {
  return (
    <Section id="ai">
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <Eyebrow>AI-assisted engineering</Eyebrow>
          <SectionHeading>AI isn&apos;t the product. It&apos;s your engineering multiplier.</SectionHeading>
          <p className="mt-4 max-w-2xl text-muted">
            Modern product engineers use AI to explore codebases, reason about architecture,
            accelerate implementation, generate tests, debug problems and improve software. The
            goal isn&apos;t to blindly generate code. The goal is to become better at engineering
            with AI.
          </p>
        </div>
        <GraphicFrame
          src="/graphics/ai-learn-nodes.png"
          alt="Neural constellation representing AI used as an engineering multiplier"
          ratio="1/1"
          sizes="(min-width: 1024px) 28vw, 70vw"
        />
      </div>
      <ol className="mt-10 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {aiWorkflow.map((step, i) => (
          <li key={step} className="flex min-w-0 flex-1 items-center gap-2 sm:min-w-[7.5rem]">
            <div className="lift-card w-full rounded-2xl border border-line bg-elevated px-3 py-4 text-center">
              <p className="font-mono type-fine text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="type-meta mt-2 text-paper">{step}</p>
            </div>
            {i < aiWorkflow.length - 1 ? (
              <span className="hidden shrink-0 text-accent sm:inline" aria-hidden>
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {aiTopics.map((topic) => (
          <li key={topic} className="lift-card type-sub rounded-xl border border-line bg-elevated px-4 py-3">
            {topic}
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-2xl text-lg text-paper">
        Don&apos;t blindly copy AI-generated code. Learn how to engineer with AI.
      </p>
    </Section>
  );
}
