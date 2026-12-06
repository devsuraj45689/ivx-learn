"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { navItems, applyCta, programLinks, site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppLink";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { ActiveLink } from "@/components/layout/ActiveLink";
import { isNavItemActive, useNavLocation } from "@/lib/nav";
import { useMobileNav } from "@/lib/mobile-nav";
import { track } from "@/lib/analytics";
import { ThemePicker } from "@/components/layout/ThemePicker";

const linkClass =
  "relative py-1 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const mobileLinkClass =
  "mobile-nav-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const activeLinkClass =
  "text-accent after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-accent";

export function Header() {
  const { open, setOpen } = useMobileNav();
  const [scrolled, setScrolled] = useState(false);
  const { pathname, sectionId } = useNavLocation();
  const applyActive = isNavItemActive("/apply", pathname, sectionId);
  const talkActive = isNavItemActive("/talk", pathname, sectionId);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors ${
          scrolled
            ? "border-line bg-ink xl:bg-ink/95 xl:backdrop-blur-md"
            : "border-transparent bg-ink xl:bg-ink/90 xl:backdrop-blur-md"
        }`}
      >
        <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link
            href="/"
            onClick={close}
            aria-label="IVX Learn home"
            className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <BrandLogo priority />
          </Link>

          <nav className="hidden items-center gap-7 text-[0.9375rem] font-medium text-paper xl:flex" aria-label="Primary">
            <ProgramsMenu />
            {navItems.slice(1).map((item) => (
              <ActiveLink
                key={item.href}
                href={item.href}
                className={linkClass}
                activeClassName={activeLinkClass}
              >
                {item.label}
              </ActiveLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 xl:flex">
            <Link
              href="/talk"
              aria-current={talkActive ? "page" : undefined}
              onClick={() => track("whatsapp_click", { source: "header" })}
              className="type-meta inline-flex items-center gap-2 text-paper hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <WhatsAppIcon className="size-4" />
              Talk to us
            </Link>
            <ButtonLink
              href="/apply"
              size="sm"
              aria-current={applyActive ? "page" : undefined}
              onClick={() => track("apply_click", { source: "header" })}
            >
              {applyCta}
            </ButtonLink>
          </div>

          <button
            type="button"
            className="relative z-10 inline-flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center rounded-[10px] text-paper xl:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <span aria-hidden className="block text-lg leading-none">
              ☰
            </span>
          </button>
        </div>
      </header>

      {open
        ? createPortal(
            <div
              id="mobile-nav"
              className="mobile-nav-drawer xl:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 py-3">
                <Link
                  href="/"
                  onClick={close}
                  aria-label="IVX Learn home"
                  className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <BrandLogo />
                </Link>
                <button
                  type="button"
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[10px] text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  aria-label="Close menu"
                  onClick={close}
                >
                  <span aria-hidden className="block text-lg leading-none">
                    ✕
                  </span>
                </button>
              </div>
              <div className="mobile-nav-drawer-body px-5 py-6">
                <nav className="flex flex-col gap-4 text-lg" aria-label="Mobile">
                  <ActiveLink href="/courses" onClick={close} className={mobileLinkClass} activeClassName="text-accent">
                    Programs
                  </ActiveLink>
                  <ul className="flex flex-col gap-3 border-l border-line pl-4 text-base">
                    {programLinks.map((item) => (
                      <li key={item.href}>
                        <ActiveLink
                          href={item.href}
                          onClick={close}
                          className={mobileLinkClass}
                          activeClassName="text-accent"
                        >
                          {item.label}
                        </ActiveLink>
                      </li>
                    ))}
                  </ul>
                  {navItems.slice(1).map((item) => (
                    <ActiveLink
                      key={item.href}
                      href={item.href}
                      onClick={close}
                      className={mobileLinkClass}
                      activeClassName="text-accent"
                    >
                      {item.label}
                    </ActiveLink>
                  ))}
                </nav>
                <div className="mt-8">
                  <ButtonLink
                    href="/apply"
                    aria-current={applyActive ? "page" : undefined}
                    onClick={() => {
                      close();
                      track("apply_click", { source: "header_mobile" });
                    }}
                  >
                    {applyCta}
                  </ButtonLink>
                </div>
                <div className="mt-10 border-t border-line pt-6">
                  <ThemePicker />
                  <div className="mt-6 flex flex-col gap-3">
                    <Link
                      href="/talk"
                      aria-current={talkActive ? "page" : undefined}
                      onClick={() => {
                        close();
                        track("whatsapp_click", { source: "header_mobile" });
                      }}
                      className="type-body inline-flex min-h-11 items-center gap-2 text-paper hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <WhatsAppIcon className="size-4" />
                      Talk to us
                    </Link>
                    <a
                      href={`mailto:${site.email}`}
                      className="type-body inline-flex min-h-11 items-center text-paper hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}

function ProgramsMenu() {
  const rootRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);
  const pinned = useRef(false);
  const dismissed = useRef(false);
  const enteredAt = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [open, setOpen] = useState(false);

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const setMenu = (next: boolean) => {
    if (!next) clearCloseTimer();
    openRef.current = next;
    setOpen(next);
  };

  useEffect(() => clearCloseTimer, []);

  useEffect(() => {
    if (!open) return;
    const close = () => {
      pinned.current = false;
      dismissed.current = false;
      setMenu(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="programs-menu relative"
      onMouseEnter={() => {
        clearCloseTimer();
        enteredAt.current = performance.now();
        if (!dismissed.current) setMenu(true);
      }}
      onMouseLeave={() => {
        dismissed.current = false;
        if (pinned.current) return;
        clearCloseTimer();
        closeTimer.current = setTimeout(() => {
          closeTimer.current = null;
          if (!pinned.current) setMenu(false);
        }, 220);
      }}
    >
      <button
        type="button"
        className={`${linkClass} inline-flex min-h-11 items-center gap-1`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => {
          const justEntered = performance.now() - enteredAt.current < 400;
          if (pinned.current || (openRef.current && !justEntered)) {
            pinned.current = false;
            dismissed.current = true;
            setMenu(false);
            return;
          }
          pinned.current = true;
          dismissed.current = false;
          setMenu(true);
        }}
      >
        Programs
        <span aria-hidden className="text-muted">
          ▾
        </span>
      </button>
      <div
        data-open={open ? "true" : "false"}
        className="programs-panel invisible absolute top-full left-0 z-20 pt-3 opacity-0 transition"
      >
        <div className="min-w-64 rounded-xl border border-line bg-elevated p-2 shadow-lg">
          <ActiveLink
            href="/courses"
            onClick={() => {
              pinned.current = false;
              dismissed.current = false;
              setMenu(false);
            }}
            className="block rounded-lg px-3 py-2 text-paper hover:bg-ink"
            activeClassName="text-accent"
          >
            All programs
          </ActiveLink>
          {programLinks.map((item) => (
            <ActiveLink
              key={item.href}
              href={item.href}
              onClick={() => {
                pinned.current = false;
                dismissed.current = false;
                setMenu(false);
              }}
              className="block rounded-lg px-3 py-2 text-paper hover:bg-ink"
              activeClassName="text-accent"
            >
              {item.label}
            </ActiveLink>
          ))}
        </div>
      </div>
    </div>
  );
}
