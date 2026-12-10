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
      <header className="sticky top-0 z-20 border-b border-white/10 bg-ink pt-[env(safe-area-inset-top)] text-mark-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 sm:gap-x-5 sm:px-6 sm:py-3">
          <Link to="/" className="flex min-h-11 min-w-0 items-center gap-2">
            <Sprig />
            <span className="truncate font-display text-base font-semibold tracking-tight sm:text-xl">Growth with Grok</span>
          </Link>
          <nav className="ml-auto flex items-center">
            <Link
              to="/heavy"
              className="inline-flex min-h-11 items-center border-b-2 border-transparent px-2 text-sm font-medium text-mark-soft sm:px-3"
              activeOptions={{ exact: true }}
              activeProps={{ className: "inline-flex min-h-11 items-center border-b-2 border-mark-soft px-2 text-sm font-medium text-mark-ink sm:px-3" }}
            >
              Heavy
            </Link>
            <a
              href="/heavy#bots"
              className="inline-flex min-h-11 items-center border-b-2 border-transparent px-2 text-sm font-medium text-mark-soft sm:px-3"
            >
              Bots
            </a>
            <Link
              to="/learn"
              className="inline-flex min-h-11 items-center border-b-2 border-transparent px-2 text-sm font-medium text-mark-soft sm:px-3"
              activeOptions={{ exact: true }}
              activeProps={{ className: "inline-flex min-h-11 items-center border-b-2 border-mark-soft px-2 text-sm font-medium text-mark-ink sm:px-3" }}
            >
              Learn
            </Link>
            <Link
              to="/example"
              className="inline-flex min-h-11 items-center border-b-2 border-transparent px-2 text-sm font-medium text-mark-soft sm:px-3"
              activeOptions={{ exact: true }}
              activeProps={{ className: "inline-flex min-h-11 items-center border-b-2 border-mark-soft px-2 text-sm font-medium text-mark-ink sm:px-3" }}
            >
              Example
            </Link>
            <Link
              to="/play"
              className="inline-flex min-h-11 items-center border-b-2 border-transparent px-2 text-sm font-medium text-mark-soft sm:px-3"
              activeOptions={{ exact: true }}
              activeProps={{ className: "inline-flex min-h-11 items-center border-b-2 border-mark-soft px-2 text-sm font-medium text-mark-ink sm:px-3" }}
            >
              Practice
            </Link>
            <Link
              to="/lab"
              className="inline-flex min-h-11 items-center border-b-2 border-transparent px-2 text-sm font-medium text-mark-soft sm:px-3"
              activeOptions={{ exact: true }}
              activeProps={{ className: "inline-flex min-h-11 items-center border-b-2 border-mark-soft px-2 text-sm font-medium text-mark-ink sm:px-3" }}
            >
              Lab
            </Link>
          </nav>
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
          © 2026 Growth with Grok. The lesson text on this site is original to this guide.
        </p>
        <p className="mt-2 max-w-3xl text-xs leading-relaxed text-muted">
          Grok is a trademark of SpaceXSI. U.S. filings for the name have also listed X.AI LLC. The name is used here only to identify that service. Growth with Grok is not made, sponsored, or endorsed by SpaceXSI. Their logo is not shown: their brand rules require the logo exactly as they supply it, and they do not allow it to be combined with another name.
        </p>
      </footer>
    </div>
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
