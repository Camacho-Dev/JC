"use client";

import { RouteAuthGate } from "@/components/RouteAuthGate";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { ReactNode } from "react";

export default function MainSectionLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <RouteAuthGate>{children}</RouteAuthGate>
      <SiteFooter />
    </>
  );
}
