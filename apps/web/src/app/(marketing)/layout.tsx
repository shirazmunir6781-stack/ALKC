import type { ReactNode } from "react";

import { FloatingWhatsAppButton } from "@/components/layout/FloatingWhatsAppButton";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <FloatingWhatsAppButton />
    </>
  );
}

