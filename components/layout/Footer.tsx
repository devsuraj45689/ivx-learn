import Link from "next/link";
import { ActiveLink } from "@/components/layout/ActiveLink";
import { courses } from "@/data/courses";
import { site } from "@/data/site";
import { BrandLogo } from "@/components/layout/BrandLogo";

const footerNav = [
  { href: "/courses", label: "Programs" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/curriculum", label: "Compare programs" },
  { href: "/faq", label: "FAQ" },
  { href: "/talk", label: "Contact" },
  { href: "/about", label: "About" },
];

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/refund", label: "Refund Policy" },
];

function FooterLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const className = "footer-link inline-flex min-h-10 items-center";

  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <ActiveLink href={href} className={className} activeClassName="footer-link">
      {children}
    </ActiveLink>
  );
}

function FooterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="footer-kicker border-b border-line pb-2">{title}</p>
      <ul className="type-sub mt-3 space-y-0.5">{children}</ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink px-5 pt-14 pb-24 sm:px-8 xl:pb-14">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div>
          <Link href="/" aria-label="IVX Learn home" className="inline-flex">
            <BrandLogo className="h-9 max-w-[12rem] sm:h-10 sm:max-w-[14rem]" />
          </Link>
          <p className="type-body mt-3 max-w-md text-paper">
            Live product-engineering programs for developers. Learn to design, build
            and ship software — from a problem to a product people can use.
          </p>
        </div>
        <FooterGroup title="Explore">
          {footerNav.map((item) => (
            <li key={item.href}>
              <FooterLink href={item.href}>{item.label}</FooterLink>
            </li>
          ))}
          {courses.map((course) => (
            <li key={course.slug}>
              <FooterLink href={`/courses/${course.slug}`}>{course.shortName}</FooterLink>
            </li>
          ))}
        </FooterGroup>
        <FooterGroup title="Legal">
          {legal.map((item) => (
            <li key={item.href}>
              <FooterLink href={item.href}>{item.label}</FooterLink>
            </li>
          ))}
        </FooterGroup>
        <FooterGroup title="Connect">
          <li>
            <FooterLink href="/talk">Talk to us</FooterLink>
          </li>
          {site.youtube ? (
            <li>
              <FooterLink href={site.youtube} external>
                YouTube
              </FooterLink>
            </li>
          ) : null}
          {site.linkedin ? (
            <li>
              <FooterLink href={site.linkedin} external>
                LinkedIn
              </FooterLink>
            </li>
          ) : null}
          {site.github ? (
            <li>
              <FooterLink href={site.github} external>
                GitHub
              </FooterLink>
            </li>
          ) : null}
          {site.portfolio ? (
            <li>
              <FooterLink href={site.portfolio} external>
                Portfolio
              </FooterLink>
            </li>
          ) : null}
          {site.telegram ? (
            <li>
              <FooterLink href={site.telegram} external>
                Telegram
              </FooterLink>
            </li>
          ) : null}
          <li>
            <a href={`mailto:${site.email}`} className="footer-link inline-flex min-h-10 items-center">
              {site.email}
            </a>
          </li>
        </FooterGroup>
      </div>
      <p className="footer-rule type-fine mx-auto mt-8 max-w-6xl pt-5 text-muted">
        © 2026 {site.legalName}. All rights reserved.
      </p>
    </footer>
  );
}
