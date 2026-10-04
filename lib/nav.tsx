"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/site";

export function navHash(href: string) {
  const index = href.indexOf("#");
  return index === -1 ? "" : href.slice(index + 1);
}

export function navPath(href: string) {
  const path = href.split("#")[0];
  return path || "/";
}

export function isNavItemActive(href: string, pathname: string, sectionId: string | null) {
  const hash = navHash(href);
  const path = navPath(href);

  if (hash) {
    return pathname === "/" && sectionId === hash;
  }

  if (path === "/") {
    return pathname === "/" && !sectionId;
  }

  return pathname === path || pathname.startsWith(`${path}/`);
}

type NavLocation = {
  pathname: string;
  sectionId: string | null;
};

const NavLocationContext = createContext<NavLocation>({ pathname: "/", sectionId: null });

export function NavLocationProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const isHome = pathname === "/";
  const sectionIds = useMemo(
    () => navItems.map((item) => navHash(item.href)).filter(Boolean),
    [],
  );
  const [homeSectionId, setHomeSectionId] = useState<string | null>(null);
  const sectionId = isHome ? homeSectionId : null;

  useEffect(() => {
    if (!isHome) return;

    const update = () => {
      const offset = 112;
      let current: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - offset <= 0) current = id;
      }
      setHomeSectionId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, [isHome, sectionIds]);

  const value = useMemo(() => ({ pathname, sectionId }), [pathname, sectionId]);

  return <NavLocationContext.Provider value={value}>{children}</NavLocationContext.Provider>;
}

export function useNavLocation() {
  return useContext(NavLocationContext);
}
