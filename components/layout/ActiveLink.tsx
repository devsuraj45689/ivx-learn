"use client";

import Link from "next/link";
import { isNavItemActive, useNavLocation } from "@/lib/nav";

export function ActiveLink({
  href,
  children,
  className,
  activeClassName,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
  onClick?: () => void;
}) {
  const { pathname, sectionId } = useNavLocation();
  const active = isNavItemActive(href, pathname, sectionId);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={active ? `${className ?? ""} ${activeClassName ?? ""}`.trim() : className}
    >
      {children}
    </Link>
  );
}
