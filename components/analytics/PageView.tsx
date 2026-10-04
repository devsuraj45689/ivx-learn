"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { reportActivity } from "@/lib/analytics";

export function PageView() {
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    reportActivity({ kind: "page", path: pathname });
  }, [pathname]);

  return null;
}
