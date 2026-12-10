import { useState } from "react";

const heights = [
  {
    id: "phd",
    label: "PhD",
    ask: "A question someone could prove wrong",
    body: "Say who it is about, what you are comparing, and which years. A useful answer can be a direction, a size, or “not shown.” Then ask for the record: original study, official page, review, news, posts. A finding and a guess do not share a sentence.",
    instead: "“Use PhD-level knowledge” only changes the voice. Nothing in it can be marked wrong.",
    paste: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Known: look up job changes, income, and hours from the last 15 years. Order: original study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.`,
  },
  {
    id: "doctorate",
    label: "Doctorate",
    ask: "A case you are allowed to lose",
    body: "A doctorate is not a longer essay. Add the stakes: what is hard to undo, who else is affected, and the date you must choose. Then the strongest case for the other path, and the fact that would change the verdict. If the reply cannot lose, it was not defended.",
    instead: "“Write this like a doctorate” asks for longer words. A defense can come back “stay.”",
    paste: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I have to choose by the end of this month.
Known: look up job changes, income, and hours from the last 15 years. Order: original study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.
Against: the strongest case for staying, and whether a source you can open supports it.
What would change the verdict: the fact that would make me stay, or leave.`,
  },
  {
    id: "above",
    label: "Above a doctorate",
    ask: "The part you have to do yourself",
    body: "Open one source yourself. If the line does not match the page, the line is wrong. Then do one move you can undo, and come back with what you actually did. A reply that sounds past every degree, and that you did not check, is a performance.",
    instead: "“Give me a God-level answer” is the costume. The height is the page you opened and the step you took.",
    paste: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I have to choose by the end of this month.
Known: look up job changes, income, and hours from the last 15 years. Order: original study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.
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
              className={`min-h-11 rounded-full border px-4 text-sm font-medium transition ${on ? "border-ink bg-ink text-mark-ink" : "border-line bg-card text-ink hover:border-mark hover:bg-mark-soft"}`}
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
