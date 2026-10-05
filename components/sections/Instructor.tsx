import Image from "next/image";
import { instructor, site } from "@/data/site";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";
import { WhatsAppIcon, WhatsAppLink } from "@/components/ui/WhatsAppLink";

export function Instructor({ embedded = false }: { embedded?: boolean }) {
  const links = [
    site.linkedin ? { href: site.linkedin, label: "LinkedIn" } : null,
    site.github ? { href: site.github, label: "GitHub" } : null,
    site.youtube ? { href: site.youtube, label: "YouTube" } : null,
    site.portfolio ? { href: site.portfolio, label: "Portfolio" } : null,
  ].filter((item): item is { href: string; label: string } => Boolean(item));

  const body = (
    <>
      <Eyebrow>Your instructor</Eyebrow>
      <SectionHeading>{instructor.heading}</SectionHeading>
      <div className="mt-10 grid gap-8 md:grid-cols-[200px_1fr] md:items-start">
        <InstructorAvatar name={instructor.name} photo={site.instructorPhoto} />
        <div>
          {instructor.name ? (
            <h3 className="text-2xl font-semibold tracking-tight">{instructor.name}</h3>
          ) : null}
          <p className={instructor.name ? "mt-1 text-muted" : "text-lg font-medium text-paper"}>
            {instructor.title}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-paper">{instructor.bio}</p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{instructor.message}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {instructor.focus.map((item) => (
              <li key={item} className="pill text-muted">
                {item}
              </li>
            ))}
          </ul>
          {links.length ? (
            <ul className="type-sub mt-6 flex flex-wrap gap-4">
              {links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-accent hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="lift-card mt-6 rounded-xl border border-line bg-elevated p-4">
            <p className="type-sub text-muted">Want the instructor profile before you apply?</p>
            <div className="mt-3">
              <WhatsAppLink
                variant="secondary"
                eventSource="instructor"
                message="Hi IVX Learn — I'd like to know more about the instructor before I apply."
              >
                <WhatsAppIcon />
                Ask on WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (embedded) return body;
  return <Section id="instructor">{body}</Section>;
}

function InstructorAvatar({ name, photo }: { name: string; photo: string }) {
  const label = name || "IVX Learn instructor";

  if (photo) {
    return (
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-elevated">
        <Image
          src={photo}
          alt={label}
          fill
          sizes="200px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-square items-center justify-center rounded-2xl border-2 border-accent/40 bg-accent-soft"
      aria-hidden
    >
      <span className="absolute inset-4 rounded-full border border-accent/30" />
      <span className="relative text-5xl font-semibold tracking-tight text-accent">IV</span>
    </div>
  );
}
