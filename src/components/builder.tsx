import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useProgress } from "@/lib/progress";

type Line = { id: string; text: string; points: number; why: string };

const parts: { id: string; label: string; ask: string; options: [Line, Line] }[] = [
  {
    id: "job",
    label: "Question",
    ask: "Which question would you send?",
    options: [
      {
        id: "topic",
        text: "What should I do with my life?",
        points: 0,
        why: "That is a speech prompt. The reply can say anything and still sound wise. Nothing was decided.",
      },
      {
        id: "real",
        text: "Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?",
        points: 1,
        why: "This names the trade, the constraint, and leaves room for no.",
      },
    ],
  },
  {
    id: "window",
    label: "Stakes",
    ask: "What has to be in the message besides the facts?",
    options: [
      {
        id: "ever",
        text: "Just tell me what you would do.",
        points: 0,
        why: "That asks for a personality. It skips the pay you cannot easily get back, and the person who shares the rent.",
      },
      {
        id: "now",
        text: "Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I choose by the end of this month.",
        points: 1,
        why: "The reply has to land on your life, not on a general essay about careers.",
      },
    ],
  },
  {
    id: "ladder",
    label: "Known",
    ask: "Where should it look first?",
    options: [
      {
        id: "loud",
        text: "Use inspiring stories about people who quit.",
        points: 0,
        why: "A good story is not a measurement. The easiest tale wins.",
      },
      {
        id: "climb",
        text: "Known: look up job changes, income, and hours from the last 15 years. Order: original study, official page, review, news, posts. If you cannot open it, write missing.",
        points: 1,
        why: "What was measured stays separate from the part no study can settle.",
      },
    ],
  },
  {
    id: "attack",
    label: "Against",
    ask: "What should it do with the path you prefer?",
    options: [
      {
        id: "yes",
        text: "Convince me to leave.",
        points: 0,
        why: "You asked for a mirror. The objection that might save you never shows up.",
      },
      {
        id: "break",
        text: "Against: the strongest case for staying, and whether a source you can open supports it.",
        points: 1,
        why: "A premium answer can argue with you. Agreement is not one.",
      },
    ],
  },
  {
    id: "shape",
    label: "Switch",
    ask: "What should the ending look like?",
    options: [
      {
        id: "essay",
        text: "Give me a bold plan and sound sure.",
        points: 0,
        why: "A sure voice hides the guess, and a bold plan with no exit is how a hard question gets a reckless answer.",
      },
      {
        id: "rows",
        text: "Middle: a 30-day trial I can undo. What I will not do. The date I look again. What would make me stay.",
        points: 1,
        why: "You leave with a move you can reverse, and the fact that would change it.",
      },
    ],
  },
];

export function BriefBuilder({ open = false }: { open?: boolean }) {
  if (open) return <BuilderOpen />;
  return <BuilderPick />;
}

function BuilderOpen() {
  const held = parts
    .map((part) => {
      const line = part.options.find((option) => option.points === 1);
      return line ? `${part.label}: ${line.text}` : "";
    })
    .filter(Boolean)
    .join("\n\n");
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm leading-relaxed text-muted">
        One example the whole way: should you leave a stable job for a smaller one that fits your hours, if rent is covered for six months? Each part shows a weak way to ask and a clearer way. Send the clearer one.
      </p>
      {parts.map((part, index) => {
        const thin = part.options.find((option) => option.points === 0);
        const heldLine = part.options.find((option) => option.points === 1);
        return (
          <article key={part.id} className="rounded-card border border-line bg-card px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-mark">
              {index + 1} · {part.label}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{part.ask}</h3>
            {thin ? (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                <span className="font-medium text-ink">Weak. </span>
                {thin.text} {thin.why}
              </p>
            ) : null}
            {heldLine ? (
              <p className="mt-3 text-sm leading-relaxed text-ink">
                <span className="font-medium">Clearer. </span>
                {heldLine.text} {heldLine.why}
              </p>
            ) : null}
          </article>
        );
      })}
      <pre className="overflow-x-auto whitespace-pre-wrap rounded-card border border-ink bg-card px-4 py-4 font-sans text-sm leading-relaxed text-ink">
        {held}
      </pre>
    </div>
  );
}

function BuilderPick() {
  const [step, setStep] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [gain, setGain] = useState(0);
  const recordBest = useProgress((s) => s.recordBest);
  const part = parts[step];
  const done = step >= parts.length;
  const chosen = parts.map((item) => item.options.find((option) => option.id === picked[item.id]));
  const score = chosen.reduce((sum, line) => sum + (line?.points ?? 0), 0);
  const current = part?.options.find((option) => option.id === picked[part.id]);
  const message = parts
    .map((item, index) => {
      const line = chosen[index];
      return line ? `${item.label}: ${line.text}` : "";
    })
    .filter(Boolean)
    .join("\n\n");

  useEffect(() => {
    if (!done) return;
    setGain(recordBest("builder", score));
  }, [done, score, recordBest]);

  function choose(line: Line) {
    if (!part) return;
    setPicked((currentPicks) => ({ ...currentPicks, [part.id]: line.id }));
    setCopied(false);
  }

  function go(next: number) {
    setStep(next);
    setFurthest((n) => Math.max(n, next));
    setCopied(false);
  }

  function restart() {
    setStep(0);
    setFurthest(0);
    setPicked({});
    setCopied(false);
    setGain(0);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-12">
      <div className="flex flex-col gap-4 lg:col-span-7">
        <p className="text-sm leading-relaxed text-muted">
          One patch of ground the whole way: should you leave a stable job for a smaller one that fits your hours, if rent is covered for six months? Each part adds a line. The box is the message those lines make.
        </p>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Parts of the message">
          {parts.map((item, index) => {
            const open = index <= furthest;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === step}
                disabled={!open}
                onClick={() => open && setStep(index)}
                className={`min-h-11 rounded-full border px-3 text-sm font-medium transition disabled:opacity-40 ${index === step ? "border-ink bg-ink text-mark-ink" : "border-line bg-paper text-ink hover:border-mark hover:bg-mark-soft"}`}
              >
                {index + 1}. {item.label}
              </button>
            );
          })}
        </div>
        {done || !part ? (
          <div className="rounded-card border border-ink bg-card px-4 py-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-mark">Your message</p>
            <p className="mt-2 font-display text-3xl font-semibold tracking-tight">
              {score} of 5 parts hold
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {score === 5
                ? "Every part holds. This is the message to reuse."
                : "A thin part is still in the message. Open that part and pick the other line."}
            </p>
            {gain > 0 ? <p className="mt-2 text-sm font-medium text-mark">+{gain} points. New best.</p> : null}
            <ul className="mt-4 flex flex-col border-t border-line">
              {parts.map((item, index) => {
                const line = chosen[index];
                const holds = line?.points === 1;
                return (
                  <li key={item.id} className="flex items-start justify-between gap-3 border-b border-line py-3">
                    <p className="text-sm leading-relaxed">
                      <span className="font-medium">{item.label}. </span>
                      <span className="text-muted">{holds ? "Holds." : "Thin."}</span>
                    </p>
                    <button type="button" className="min-h-11 shrink-0 text-sm font-medium text-mark" onClick={() => setStep(index)}>
                      Change
                    </button>
                  </li>
                );
              })}
            </ul>
            <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink">{message}</pre>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-mark px-5 text-sm font-medium text-mark-ink" onClick={copyMessage}>
                {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
                {copied ? "Copied" : "Copy this message"}
              </button>
              <button type="button" className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-medium" onClick={restart}>
                Start over
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Part {step + 1} of {parts.length}
            </p>
            <h3 className="font-display text-3xl font-semibold tracking-tight">{part.ask}</h3>
            <div className="flex flex-col gap-2">
              {part.options.map((option) => {
                const on = current?.id === option.id;
                const revealed = Boolean(current);
                const strong = option.points === 1;
                let face = "border-line bg-card text-ink hover:border-ink";
                if (on && strong) face = "border-ink bg-ink text-mark-ink";
                else if (on) face = "border-line bg-paper text-muted";
                else if (revealed && strong) face = "border-ink bg-card text-ink";
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(option)}
                    className={`rounded-card border px-4 py-4 text-left text-sm leading-relaxed ${face}`}
                  >
                    {revealed ? (
                      <span className={`mb-2 block text-xs font-semibold uppercase tracking-widest ${on && strong ? "text-mark-ink" : "text-mark"}`}>
                        {on && !strong ? "Too thin" : strong ? "This line holds" : "The other line"}
                      </span>
                    ) : null}
                    {option.text}
                  </button>
                );
              })}
            </div>
            {current ? (
              <p className="text-sm leading-relaxed text-ink" role="status">
                {current.why} {current.points === 1 ? "It is in the message." : "You can switch before the next part."}
              </p>
            ) : (
              <p className="text-sm text-muted">Pick the line you would actually send. Then you will see why.</p>
            )}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-medium disabled:opacity-40"
                disabled={step === 0}
                onClick={() => setStep((n) => Math.max(0, n - 1))}
              >
                Back
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink disabled:opacity-40"
                disabled={!current}
                onClick={() => go(step + 1)}
              >
                {step === parts.length - 1 ? "See the whole message" : "Add the next line"}
              </button>
              {furthest >= parts.length ? (
                <button
                  type="button"
                  className="inline-flex min-h-11 items-center text-sm font-medium"
                  onClick={() => setStep(parts.length)}
                >
                  Back to the whole message
                </button>
              ) : null}
            </div>
          </div>
        )}
      </div>
      <aside className="flex flex-col gap-3 rounded-card border border-ink bg-card p-4 lg:sticky lg:top-24 lg:col-span-5" aria-live="polite">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-mark">What would be sent</p>
          <p className="text-right text-sm tabular-nums text-muted">
            <span className="font-display text-3xl font-semibold text-mark">{chosen.filter(Boolean).length}</span> lines
            <span className="mt-1 block">{score} hold</span>
          </p>
        </div>
        <ol className="flex flex-col gap-3">
          {parts.map((item, index) => {
            const line = chosen[index];
            return (
              <li key={item.id}>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">{item.label}</p>
                <p className={`mt-1 text-sm leading-relaxed ${line ? "text-ink" : "text-muted"}`}>
                  {line ? line.text : "Not chosen yet."}
                </p>
              </li>
            );
          })}
        </ol>
        {message ? (
          <button type="button" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium" onClick={copyMessage}>
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
            {copied ? "Copied" : "Copy this message"}
          </button>
        ) : null}
      </aside>
    </div>
  );
}
