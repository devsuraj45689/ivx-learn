"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAdmin } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/layout/BrandLogo";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/payments", label: "Payments" },
  { href: "/admin/activity", label: "Activity" },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({
  email,
  children,
}: {
  email: string | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);

  if (pathname.startsWith("/admin/login")) {
    return (
      <main id="main" className="min-h-full bg-ink px-5 py-10 sm:px-8">
        {children}
      </main>
    );
  }

  return (
    <div className="flex min-h-dvh bg-ink">
      {open ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh w-60 shrink-0 flex-col border-r border-line bg-elevated transition-transform md:sticky md:top-0 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-line px-5 py-5">
          <BrandLogo className="h-7 max-w-[9rem]" />
          <p className="mt-3 type-fine text-muted">Admin</p>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`cursor-pointer rounded-xl px-3 py-2 text-sm ${
                isActive(pathname, link.href)
                  ? "bg-accent text-on-accent"
                  : "text-paper hover:bg-paper/8"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-line p-4">
          {email ? <p className="mb-3 truncate type-fine text-muted">{email}</p> : null}
          <form action={logoutAdmin}>
            <Button type="submit" variant="secondary" size="sm" className="w-full">
              Log out
            </Button>
          </form>
        </div>
      </aside>

      <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3 md:hidden">
          <button
            type="button"
            className="cursor-pointer rounded-lg border border-line px-3 py-1.5 text-sm"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
          <p className="text-sm font-medium">Admin</p>
        </div>
        <main id="main" className="flex-1 px-5 py-8 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
