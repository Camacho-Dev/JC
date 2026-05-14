import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

function IconShell({ className = "h-5 w-5 shrink-0", children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
      {...rest}
    >
      {children}
    </svg>
  );
}

export function IconNavDashboard(props: IconProps) {
  return (
    <IconShell {...props}>
      <rect x="3" y="3" width="7" height="9" rx="1.25" />
      <rect x="14" y="3" width="7" height="5" rx="1.25" />
      <rect x="14" y="11" width="7" height="10" rx="1.25" />
      <rect x="3" y="15" width="7" height="6" rx="1.25" />
    </IconShell>
  );
}

export function IconNavInbox(props: IconProps) {
  return (
    <IconShell {...props}>
      <path d="M22 12h-6l-2 3H10L8 12H2" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </IconShell>
  );
}

export function IconNavGlobe(props: IconProps) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </IconShell>
  );
}

export function IconNavLayers(props: IconProps) {
  return (
    <IconShell {...props}>
      <path d="m12.83 2.18 8 3.6a1 1 0 0 1 0 1.84l-8 3.6a2 2 0 0 1-1.66 0l-8-3.6a1 1 0 0 1 0-1.84l8-3.6a2 2 0 0 1 1.66 0z" />
      <path d="M22 12.65v.75a1 1 0 0 1-.55.9l-8 4a2 2 0 0 1-1.9 0l-8-4A1 1 0 0 1 2 13.4v-.75" />
      <path d="M22 17.65v.75a1 1 0 0 1-.55.9l-8 4a2 2 0 0 1-1.9 0l-8-4A1 1 0 0 1 2 18.4v-.75" />
    </IconShell>
  );
}

export function IconNavUsers(props: IconProps) {
  return (
    <IconShell {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </IconShell>
  );
}

export function IconNavHeadset(props: IconProps) {
  return (
    <IconShell {...props}>
      <path d="M3 11v3a4 4 0 0 0 4 4h1" />
      <path d="M21 11v3a4 4 0 0 1-4 4h-1" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      <rect x="5" y="9" width="4" height="7" rx="2" />
      <rect x="15" y="9" width="4" height="7" rx="2" />
    </IconShell>
  );
}

export function IconExternal(props: IconProps) {
  return (
    <IconShell {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
    </IconShell>
  );
}

export function IconLogout(props: IconProps) {
  return (
    <IconShell {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </IconShell>
  );
}

export function IconActivity(props: IconProps) {
  return (
    <IconShell {...props}>
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </IconShell>
  );
}
