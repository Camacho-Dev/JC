import { PortalChrome } from "@/components/PortalChrome";
import type { ReactNode } from "react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return <PortalChrome>{children}</PortalChrome>;
}
