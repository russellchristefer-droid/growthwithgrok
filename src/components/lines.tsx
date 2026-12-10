import { useState } from "react";

const steps = [
  {
    n: "01",
    field: "Question",
    height: "PhD",
    title: "A question that can be answered no",
    body: "Name the choice, the constraint, and the time you can live with the downside. If the honest answer is “do not,” the reply has to be allowed to say that.",
    line: "Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?",
    skip: "“What should I do with my life?” asks for a speech. Nothing in it can be wrong.",
  },
  {
    n: "02",
    field: "Stakes",
    height: "Doctorate",
    title: "The stakes",
    body: "Say what is hard to undo, who else is affected, and the date you have to choose. A premium answer is useless if it ignores the part you cannot take back.",
    line: "Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I have to choose by the end of this month.",
    skip: "“Just tell me what you would do” skips the life the choice lands on.",
  },
  {
    n: "03",
    field: "Look it up",
    height: "PhD",
    title: "What is known",
    body: "Ask for what was measured, in order: original study, official page, review, news, then posts. If a page cannot be opened, that line says missing. A finding and a guess do not share a sentence.",
    line: "Known: open the Bureau of Labor Statistics note on job tenure for January 2024, then the UK four-day week pilot that kept full pay. If a page will not open, write missing. A pay cut is not the same study as shorter hours at the same pay.",
    skip: "“Use inspiring stories” treats a blog like a study.",
  },
  {
    n: "04",
    field: "Other side",
    height: "Doctorate",
    title: "The case against you",
    body: "Ask for the strongest reason to take the other path, and whether a real source supports it. A reply that only agrees with you is not a premium answer. It is a mirror.",
    line: "Against: the strongest case for staying, and whether a source you can open supports it.",
    skip: "“Convince me to leave” throws away the objection that might save you.",
  },
  {
    n: "05",
    field: "Next step",
    height: "Above a doctorate",
    title: "What would change your mind",
    body: "Ask for one move you can reverse, what you will not do, the date you look again, and the fact that would make you switch. Then open one source yourself. Grok can draft this. It cannot live it.",
    line: "Middle: a 30-day trial I can undo. What I will not do. The date I look again. What would make me stay.",
    skip: "A bold plan with no exit is how a hard question gets a reckless answer.",
  },
] as const;

export function LineSteps({ open = false }: { open?: boolean }) {
  if (open) return <LinesOpen />;
  return <LinesPick />;
}

function LinesOpen() {
  return (
    <ol className="flex flex-col gap-4">
      {steps.map((step) => (
        <li key={step.n}>
          <article className="rounded-card border border-ink bg-card px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-mark">
              {step.n} · {step.height} · {step.field}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink">{step.body}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              <span className="font-medium">Example. </span>
              {step.line}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              <span className="font-medium text-ink">If you skip it. </span>
              {step.skip}
            </p>
          </article>
        </li>
      ))}
    </ol>
  );
}

function LinesPick() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="The five lines">
        {steps.map((item, i) => {
          const on = i === index;
          return (
            <button
              key={item.n}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setIndex(i)}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium ${on ? "border-ink bg-ink text-mark-ink" : "border-line bg-card text-ink"}`}
            >
              {item.n} {item.field}
            </button>
          );
        })}
      </div>
      <article className="rounded-card border border-ink bg-card px-5 py-5" role="tabpanel">
        <p className="text-xs font-semibold uppercase tracking-widest text-mark">
          {step.height} · {step.field}
        </p>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{step.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink">{step.body}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink">
          <span className="font-medium">Example. </span>
          {step.line}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          <span className="font-medium text-ink">If you skip it. </span>
          {step.skip}
        </p>
      </article>
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          className="inline-flex min-h-11 items-center text-sm font-medium text-ink disabled:text-muted"
          disabled={index === 0}
          onClick={() => setIndex((n) => n - 1)}
        >
          Previous line
        </button>
        <p className="text-sm tabular-nums text-muted">
          {index + 1} of {steps.length}
        </p>
        <button
          type="button"
          className="inline-flex min-h-11 items-center text-sm font-medium text-mark disabled:text-muted"
          disabled={index === steps.length - 1}
          onClick={() => setIndex((n) => n + 1)}
        >
          Next line
        </button>
      </div>
    </div>
  );
}
