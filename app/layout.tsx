import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { Analytics } from "@/components/layout/Analytics";
import { AppShell } from "@/components/layout/AppShell";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "IVX Learn — Build Real Products With AI",
    template: "%s | IVX Learn",
  },
  description: site.description,
  openGraph: {
    title: "IVX Learn — Build Real Products With AI",
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IVX Learn — Build Real Products With AI",
    description: site.description,
  },
  icons: {
    icon: [
      {
        url: "/brand/favicon-light-32.png",
        media: "(prefers-color-scheme: light)",
        type: "image/png",
        sizes: "32x32",
      },
      {
        url: "/brand/favicon-dark-32.png",
        media: "(prefers-color-scheme: dark)",
        type: "image/png",
        sizes: "32x32",
      },
    ],
    apple: [
      {
        url: "/brand/favicon-light-180.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/brand/favicon-dark-180.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-paper pb-12 xl:pb-0">
        <Script id="ivx-theme" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem("ivx-theme");if(t!=="light"&&t!=="dark")t="dark";document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`}
        </Script>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <AppShell>{children}</AppShell>
        <ThemeSwitcher />
        <Analytics />
      </body>
    </html>
  );
}
