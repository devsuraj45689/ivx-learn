import { ProductLoopDiagram } from "@/components/graphics/ProductLoopDiagram";
import { Section, SectionHeading } from "@/components/ui/Section";

const beforeStatements = [
  "You may know a framework.",
  "You may know JavaScript.",
  "You may use ChatGPT every day.",
];

export function Problem() {
  return (
    <Section id="problem" className="border-t border-line">
      <div className="mx-auto max-w-4xl text-center">
        <p className="pill kicker mx-auto mb-5 w-fit border-accent/40 bg-accent-soft text-accent">
          The gap
        </p>
        <SectionHeading className="mx-auto">
          Knowing technologies isn&apos;t the same as knowing how to build a product.
        </SectionHeading>
        <ul className="type-body mx-auto mt-8 max-w-xl space-y-3 text-paper">
          {beforeStatements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="type-body mt-8 text-paper">But building a real product requires more:</p>
      </div>
      <div className="mt-8">
        <ProductLoopDiagram />
      </div>
      <p className="type-body mt-8 text-center text-accent">
        IVX Learn teaches product engineering — that complete loop.
      </p>
    </Section>
  );
}
