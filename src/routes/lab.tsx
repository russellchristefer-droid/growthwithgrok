import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { RankRings } from "@/components/marks";
import { fillMissing, heightOf, isCostume, labSeeds, scoreCount, scorePrompt, type RubricHit } from "@/lib/score-prompt";

export const Route = createFileRoute("/lab")({
  component: LabPage,
});

const groups = ["PhD", "Doctorate", "Above", "Both ways"] as const;

function LabPage() {
  const [text, setText] = useState(labSeeds[1].text);
  const [copied, setCopied] = useState(false);
  const hits = useMemo(() => scorePrompt(text), [text]);
  const height = heightOf(hits);
  const ready = useMemo(() => fillMissing(text, hits), [text, hits]);
  const costume = isCostume(text) && height === "Not a question yet";

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  function add(line: string) {
    setText((current) => (current.trim() ? `${current.trim()}\n${line}` : line));
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-mark">Lab</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Put the real question on the bench.</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          The bench marks the height. A PhD ask can be wrong. A doctorate can lose. Above that, you open one source and you do not ask it to choose. Nothing here is sent.
        </p>
      </header>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Example messages">
        {labSeeds.map((seed) => {
          const on = text === seed.text;
          return (
            <button
              key={seed.label}
              type="button"
              aria-pressed={on}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium ${on ? "border-ink bg-ink text-mark-ink" : "border-line bg-card text-ink"}`}
              onClick={() => setText(seed.text)}
            >
              {seed.label}
            </button>
          );
        })}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <label htmlFor="brief" className="text-sm font-medium">
            Your message
          </label>
          <textarea
            id="brief"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={14}
            className="min-h-72 w-full resize-y rounded-card border border-line bg-card px-4 py-3 text-base leading-relaxed text-ink outline-none"
            placeholder="Question: should I…"
          />
          <p className="text-sm text-muted">
            {scoreCount(hits)} of {hits.length} lines. Add a missing line, or write it in your own words.
          </p>
        </div>

        <div className="rounded-card border border-ink bg-card/90 px-4 py-4 sm:px-5">
          <div className="flex items-center gap-4">
            <RankRings pct={height === "Above a doctorate" ? 100 : height === "Doctorate" ? 66 : height === "PhD" ? 33 : 8} />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-mark">Height</p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight">{height}</h2>
            </div>
          </div>
          {costume ? (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              That asks for a rank. “God-level” and “PhD-level” only change the voice. The height is the lines below.
            </p>
          ) : null}
          <div className="mt-4 flex flex-col gap-5">
            {groups.map((group) => (
              <Group key={group} name={group} hits={hits.filter((hit) => hit.group === group)} onAdd={add} />
            ))}
          </div>
        </div>
      </div>

      <section className="rounded-card border border-line bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h2 className="font-display text-xl font-semibold">
            {ready === text.trim() ? "Ready to paste" : "Your words, plus the missing lines"}
          </h2>
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium"
            onClick={() => copy(ready)}
          >
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="overflow-x-auto whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed text-ink">{ready}</pre>
      </section>
    </div>
  );
}

function Group({ name, hits, onAdd }: { name: string; hits: RubricHit[]; onAdd: (line: string) => void }) {
  return (
    <section>
      <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">{name}</h3>
      <ul className="mt-2 flex flex-col">
        {hits.map((hit) => (
          <li key={hit.id} className="border-t border-line py-3">
            <p className="flex items-start gap-3 text-sm font-medium">
              <span
                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center border ${hit.hit ? "border-ink bg-ink text-mark-ink" : "border-line text-transparent"}`}
                aria-hidden
              >
                <Check className="h-3 w-3" />
              </span>
              <span>{hit.label}</span>
            </p>
            {hit.hit ? null : (
              <div className="mt-2 pl-8">
                <p className="text-sm leading-relaxed text-muted">{hit.hint}</p>
                <button
                  type="button"
                  className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-mark"
                  onClick={() => onAdd(hit.add)}
                >
                  Add this line
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
