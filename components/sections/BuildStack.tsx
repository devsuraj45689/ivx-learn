import { stacks, type StackGroup } from "@/data/curriculum";
import { courses, type CourseSlug } from "@/data/courses";
import { StackMark, stackTokens } from "@/components/graphics/StackMark";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function BuildStack({ slug }: { slug?: CourseSlug }) {
  if (slug) {
    return (
      <div>
        <h2 className="type-h2 tracking-tight">The modern stack behind the work</h2>
        <p className="type-sub mt-3 max-w-2xl text-muted">
          You will use these technologies as part of building the product. Product engineering
          is the skill.
        </p>
        <StackGrid groups={stacks[slug]} />
      </div>
    );
  }

  return (
    <Section id="stack" className="border-t border-line">
      <Eyebrow>The stack</Eyebrow>
      <SectionHeading>The modern stack behind the work.</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        Build modern software with a production-oriented web stack and modern AI capabilities.
        The 30-day program uses the core of that stack to ship one product. The 90-day program
        goes deeper.
      </p>
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        {courses.map((course) => (
          <div key={course.slug}>
            <h3 className="type-h3">{course.shortName}</h3>
            <StackGrid groups={stacks[course.slug]} />
          </div>
        ))}
      </div>
    </Section>
  );
}

function StackGrid({ groups }: { groups: readonly StackGroup[] }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {groups.map((group) => (
        <div key={group.label} className="lift-card rounded-xl border border-line bg-elevated p-4">
          <p className="type-meta text-paper">{group.label}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {stackTokens(group.items).map((item) => (
              <li key={item} className="pill bg-ink text-paper">
                <span className="text-accent">
                  <StackMark label={item} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
