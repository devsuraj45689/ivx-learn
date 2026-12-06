"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyCta } from "@/components/layout/MobileStickyCta";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { NavLocationProvider } from "@/lib/nav";
import { MobileNavProvider } from "@/lib/mobile-nav";
import { PageView } from "@/components/analytics/PageView";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/admin")) {
    return <div className="flex min-h-dvh flex-1 flex-col">{children}</div>;
  }

  const focusedLead = pathname === "/join";

  return (
    <NavLocationProvider>
      <MobileNavProvider>
        <PageView />
        <Header />
        <main id="main" className={focusedLead ? "flex-1" : "flex-1 pb-24 xl:pb-0"}>
          {children}
        </main>
        <Footer />
        {focusedLead ? null : <MobileStickyCta />}
        <ScrollToTop />
      </MobileNavProvider>
    </NavLocationProvider>
  );
}
