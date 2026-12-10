import { Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Field } from "@/components/marks";
import { useProgress } from "@/lib/progress";

export function AppShell({ children }: { children: ReactNode }) {
  const hydrate = useProgress((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="relative min-h-screen text-ink">
      <Field />
      <header className="sticky top-0 z-20 border-b border-line bg-card/95 pt-[env(safe-area-inset-top)] text-ink backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-3 py-2 sm:px-6">
          <Link to="/" className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-xl px-1 transition hover:bg-mark-soft">
            <Sprig />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-mark">Separate guide</span>
              <span className="truncate font-display text-lg font-semibold tracking-tight sm:text-xl">Growth with Grok</span>
            </span>
          </Link>
          <nav className="order-3 flex w-full items-center sm:order-none sm:w-auto">
            <NavItem to="/heavy">Heavy</NavItem>
            <NavItem to="/learn">Catalog</NavItem>
            <NavItem to="/example">Example</NavItem>
            <NavItem to="/play">Practice</NavItem>
            <NavItem to="/lab">Lab</NavItem>
          </nav>
          <a
            href="https://learn.grok.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="SpaceXSI’s own lessons at learn.grok.com. This guide is not part of that required course. Opens in a new tab."
            className="ml-auto inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-3 text-sm font-medium text-ink"
          >
            Official site
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">{children}</main>
      <footer className="relative mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="mb-4 flex items-center gap-3" aria-hidden>
          <span className="h-px flex-1 bg-line" />
          <Sprig />
          <span className="h-px flex-1 bg-line" />
        </div>
        <p className="max-w-3xl text-xs leading-relaxed text-muted">
          © 2026 XDruid-I LLC. All rights reserved. This website is published by XDruid-I LLC. It is a separate guide, not part of the required course at learn.grok.com, not professional advice, and not affiliated with SpaceX Super Intelligence LLC.{" "}
          <Link to="/legal" className="underline">
            Legal disclaimer
          </Link>
          .
        </p>
      </footer>
    </div>
  );
}

function NavItem({ to, children }: { to: "/heavy" | "/learn" | "/example" | "/play" | "/lab"; children: string }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-11 items-center rounded-lg border-b-2 border-transparent px-2 text-sm font-medium text-muted transition hover:bg-mark-soft hover:text-ink sm:px-3"
      activeOptions={{ exact: true }}
      activeProps={{ className: "inline-flex min-h-11 items-center border-b-2 border-mark px-2 text-sm font-medium text-ink sm:px-3" }}
    >
      {children}
    </Link>
  );
}

function Sprig() {
  return (
    <svg className="h-7 w-7" viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="16" fill="#E7F4F4" />
      <g fill="#163038">
        <path d="M32 36C22 34 12 24 16 12c10 2 16 12 16 24z" />
        <path d="M32 33c8-2 18-6 16-16-8 1-14 8-16 16z" />
        <rect x="29.6" y="34" width="4.8" height="16" rx="2.4" />
      </g>
    </svg>
  );
}
