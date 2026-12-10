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
      <header className="sticky top-0 z-20 border-b border-ink/15 bg-card pt-[env(safe-area-inset-top)] text-ink">
        <div className="h-0.5 bg-mark" aria-hidden />
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2 sm:px-6">
          <Link to="/" className="flex min-h-11 min-w-0 items-center gap-2.5">
            <Sprig />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-lg font-semibold tracking-tight sm:text-xl">Growth with Grok</span>
              <span className="mt-0.5 hidden text-[11px] tracking-wide text-muted sm:block">Five lines. Then open the page.</span>
            </span>
          </Link>
          <nav className="order-3 flex w-full items-center border-t border-line sm:order-none sm:w-auto sm:border-0" aria-label="Sections">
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
            aria-label="learn.grok.com, published by SpaceXSI. Opens in a new tab."
            className="ml-auto flex min-h-11 flex-col items-end justify-center leading-none"
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-mark">Their lessons</span>
            <span className="mt-1 text-sm text-ink">learn.grok.com</span>
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">{children}</main>
      <footer className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center gap-3" aria-hidden>
          <span className="h-px flex-1 bg-line" />
          <Sprig />
          <span className="h-px flex-1 bg-line" />
        </div>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight">Growth with Grok</p>
            <p className="mt-1 text-sm text-ink">Five lines. Then open the page.</p>
            <p className="mt-1 text-sm text-muted">Published by XDruid-I ALPHA LLC. Holder: Christefer Lee Russell-Barnett.</p>
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm" aria-label="Footer">
            <Link to="/heavy" className="text-muted">
              Heavy
            </Link>
            <Link to="/learn" className="text-muted">
              Catalog
            </Link>
            <Link to="/example" className="text-muted">
              Example
            </Link>
            <Link to="/play" className="text-muted">
              Practice
            </Link>
            <Link to="/lab" className="text-muted">
              Lab
            </Link>
            <Link to="/legal" className="text-ink">
              Legal
            </Link>
          </nav>
        </div>
        <p className="mt-6 max-w-3xl border-t border-line pt-4 text-xs leading-relaxed text-muted">
          © 2026 XDruid-I ALPHA LLC. All rights reserved. Not affiliated with SpaceX Super Intelligence LLC, and not part of the lessons at learn.grok.com. Not professional advice.{" "}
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
      className="inline-flex min-h-11 items-center border-b-2 border-transparent px-2 text-sm font-medium text-muted sm:px-3"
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
