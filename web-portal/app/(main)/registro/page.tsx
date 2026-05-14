import { redirect } from "next/navigation";

const base = (process.env.NEXT_PUBLIC_JC_PUBLIC_URL || "http://127.0.0.1:3000").replace(/\/$/, "");

export default function PortalRegistroRedirectPage() {
  redirect(`${base}/registro`);
}
