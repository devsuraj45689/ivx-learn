import { learningSkills } from "@/data/curriculum";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function Skills() {
  return (
    <Section id="skills" className="border-t border-line">
      <Eyebrow>What you learn</Eyebrow>
      <SectionHeading>What you learn by building.</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        The skill is product engineering: taking software from a problem to something people
        can use. Technologies are how you do that work.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {learningSkills.map((skill, index) => (
          <li key={skill.title} className="lift-card rounded-2xl border border-line bg-elevated p-5">
            <p className="font-mono text-sm text-accent">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="type-h3 mt-2">{skill.title}</h3>
            <p className="type-sub mt-2 text-muted">{skill.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
