import { useState } from "react";

const heights = [
  {
    id: "phd",
    label: "PhD",
    ask: "Think like a researcher",
    body: "Use Grok the way a reviewer uses a paper. Say who it is about, what you are comparing, and which years. A useful answer can be a direction, a size, or “not shown.” A number stays inside the group that was measured. A finding and a guess do not share a sentence.",
    instead: "“Use PhD-level knowledge” only changes the voice. Nothing in it can be marked wrong.",
    paste: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Known: open the U.S. Bureau of Labor Statistics note on job tenure for January 2024, then the UK four-day week pilot that kept full pay. If a page will not open, write missing. Mark each line finding or guess. A pay cut is not the same study as shorter hours at the same pay.`,
  },
  {
    id: "doctorate",
    label: "Doctorate",
    ask: "Think like an examiner",
    body: "Use Grok the way a committee uses a defense. Add what is hard to undo, who else pays for it, and the date. Then ask for the strongest case against you. If the reply cannot come back “stay,” or “do not,” it was not a defense. It was a speech.",
    instead: "“Write this like a doctorate” asks for longer words. A defense can come back “stay.”",
    paste: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I have to choose by the end of this month.
Known: open the U.S. Bureau of Labor Statistics note on job tenure for January 2024, then the UK four-day week pilot that kept full pay. If a page will not open, write missing. Mark each line finding or guess. A pay cut is not the same study as shorter hours at the same pay.
Against: the strongest case for staying, and whether a source you can open supports it.
What would change the verdict: the fact that would make me stay, or leave.`,
  },
  {
    id: "above",
    label: "Above a doctorate",
    ask: "Think like the person who must live it",
    body: "Use Grok the way a careful lead uses a draft. It can design one step you can undo, the date you look again, and the fact that stops you. It cannot open the page, give the notice, or sit with the person who shares the cost. If the line does not match the page, the line is wrong.",
    instead: "“Give me a God-level answer” is the costume. The height is the page you opened and the step you took.",
    paste: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I have to choose by the end of this month.
Known: open the U.S. Bureau of Labor Statistics note on job tenure for January 2024, then the UK four-day week pilot that kept full pay. If a page will not open, write missing. Mark each line finding or guess. A pay cut is not the same study as shorter hours at the same pay.
Against: the strongest case for staying, and whether a source you can open supports it.
Middle: a 30-day trial I can undo. What I will not do. The date I look again. What would make me switch.
I will open one source before I trust a number. Do not choose for me. I will come back with what I did, and what the plan got wrong.`,
  },
] as const;

export function Heights({ open = false }: { open?: boolean }) {
  if (open) return <HeightsOpen />;
  return <HeightsPick />;
}

function HeightsOpen() {
  return (
    <div className="flex flex-col gap-4">
      {heights.map((height, index) => (
        <article key={height.id} className="rounded-card border border-ink bg-card px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-mark">
            {index + 1} · {height.label}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{height.ask}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink">{height.body}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{height.instead}</p>
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-card border border-line bg-paper px-4 py-4 font-sans text-sm leading-relaxed text-ink">
            {height.paste}
          </pre>
        </article>
      ))}
    </div>
  );
}

function HeightsPick() {
  const [id, setId] = useState<(typeof heights)[number]["id"]>("phd");
  const height = heights.find((item) => item.id === id) ?? heights[0];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="How high the ask goes">
        {heights.map((item) => {
          const on = item.id === height.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => setId(item.id)}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium ${on ? "border-ink bg-ink text-mark-ink" : "border-line bg-card text-ink"}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="rounded-card border border-ink bg-card px-5 py-5">
        <p className="font-display text-2xl font-semibold tracking-tight">{height.ask}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink">{height.body}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted" role="status">
          {height.instead}
        </p>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap rounded-card border border-line bg-paper px-4 py-4 font-sans text-sm leading-relaxed text-ink">
        {height.paste}
      </pre>
    </div>
  );
}
