import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { ThreeColumns } from "@/components/columns";
import type { Block } from "@/lib/curriculum";
import { lessonKey } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";

export function Blocks({
  blocks,
  courseId,
  lessonId,
}: {
  blocks: Block[];
  courseId: string;
  lessonId: string;
}) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((block, i) => {
        if (block.type === "p") {
          return (
            <p key={i} className="text-base leading-relaxed text-ink sm:text-lg">
              {block.text}
            </p>
          );
        }
        if (block.type === "h") {
          return (
            <h2 key={i} className="font-display text-2xl font-semibold tracking-tight text-ink">
              {block.text}
            </h2>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={i} className="flex flex-col gap-2 border-l-2 border-mark pl-4">
              {block.items.map((item) => (
                <li key={item} className="text-base leading-relaxed text-ink">
                  {item}
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "note") {
          return (
            <aside key={i} className="rounded-card border border-line bg-card px-4 py-4 sm:px-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-mark">{block.title}</p>
              <p className="mt-2 text-base leading-relaxed text-ink">{block.text}</p>
            </aside>
          );
        }
        if (block.type === "compare") {
          return <Compare key={i} weak={block.weak} strong={block.strong} why={block.why} />;
        }
        if (block.type === "copy") {
          return <CopyBlock key={i} label={block.label} text={block.text} />;
        }
        if (block.type === "columns") {
          return <ThreeColumns key={i} pros={block.pros} cons={block.cons} middle={block.middle} />;
        }
        if (block.type === "exchange") {
          return <Exchange key={i} turns={block.turns} />;
        }
        return <CheckCard key={i} courseId={courseId} lessonId={lessonId} block={block} />;
      })}
    </div>
  );
}

function Compare({ weak, strong, why }: { weak: string; strong: string; why: string }) {
  const [open, setOpen] = useState(false);
  return (
    <figure className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <PromptFace kicker="Loose" body={weak} tone="weak" />
        <PromptFace kicker="Use this" body={strong} tone="strong" />
      </div>
      <button
        type="button"
        className="min-h-11 self-start text-sm font-medium text-mark underline decoration-mark/40 underline-offset-4"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {open ? "Hide the reason" : "Why this one works"}
      </button>
      {open ? <figcaption className="text-sm leading-relaxed text-muted">{why}</figcaption> : null}
    </figure>
  );
}

function PromptFace({ kicker, body, tone }: { kicker: string; body: string; tone: "weak" | "strong" }) {
  return (
    <div className={`rounded-card border px-4 py-4 ${tone === "strong" ? "border-ink bg-card" : "border-line bg-paper"}`}>
      <p className={`text-xs font-semibold uppercase tracking-widest ${tone === "strong" ? "text-ink" : "text-muted"}`}>
        {kicker}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink">{body}</p>
    </div>
  );
}

function Exchange({ turns }: { turns: { who: "you" | "grok"; text: string }[] }) {
  return (
    <ol className="flex flex-col gap-3" aria-label="Example exchange">
      {turns.map((turn, index) => (
        <li
          key={index}
          className={`rounded-card border px-4 py-4 ${turn.who === "grok" ? "border-ink bg-card" : "border-line bg-paper"}`}
        >
          <p className={`text-xs font-semibold uppercase tracking-widest ${turn.who === "grok" ? "text-mark" : "text-muted"}`}>
            {turn.who === "grok" ? "Grok" : "You"}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink">{turn.text}</p>
        </li>
      ))}
    </ol>
  );
}

function CopyBlock({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-card border border-line bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">{label}</p>
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-ink"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed text-ink">{text}</pre>
    </div>
  );
}

function CheckCard({
  courseId,
  lessonId,
  block,
}: {
  courseId: string;
  lessonId: string;
  block: Extract<Block, { type: "check" }>;
}) {
  const id = lessonKey(courseId, lessonId);
  const already = useProgress((s) => s.done.includes(id));
  const clearCheck = useProgress((s) => s.clearCheck);
  const miss = useProgress((s) => s.miss);
  const streak = useProgress((s) => s.streak);
  const [picked, setPicked] = useState<number | null>(null);
  const choice = picked;
  const correct = choice === block.answer;

  useEffect(() => {
    if (choice === null) return;
    if (choice === block.answer) clearCheck(id);
    else miss();
  }, [choice, block.answer, id, clearCheck, miss]);

  return (
    <section className="rounded-card border border-ink bg-card px-4 py-5 sm:px-5" aria-label="Check">
      <p className="text-xs font-semibold uppercase tracking-widest text-mark">Check</p>
      <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">{block.prompt}</h2>
      <div className="mt-4 flex flex-col gap-2" role="group" aria-label="Answers">
        {block.options.map((option, index) => {
          const selected = choice === index;
          const show = choice !== null;
          const isRight = index === block.answer;
          let face = "border-line bg-paper transition hover:border-mark hover:bg-mark-soft";
          if (show && isRight) face = "border-ink bg-ink text-mark-ink";
          else if (show && selected) face = "border-line bg-paper text-muted";
          return (
            <button
              key={option}
              type="button"
              className={`min-h-11 rounded-xl border px-4 py-3 text-left text-sm leading-relaxed ${face}`}
              onClick={() => setPicked(index)}
              aria-pressed={selected}
            >
              {show && isRight ? (
                <span className="mb-1 block text-xs font-semibold uppercase tracking-widest">
                  {selected ? "Correct" : "Right answer"}
                </span>
              ) : null}
              {show && selected && !isRight ? (
                <span className="mb-1 block text-xs font-semibold uppercase tracking-widest">Not this one</span>
              ) : null}
              {option}
            </button>
          );
        })}
      </div>
      {choice !== null ? (
        <p className="mt-4 text-sm leading-relaxed text-ink" role="status">
          {correct ? "Correct. " : "Not quite. The filled answer is the right one. "}
          {correct && streak >= 2 ? `${streak} in a row. ` : ""}
          {block.explain}
        </p>
      ) : null}
      {already && choice === null ? (
        <p className="mt-4 text-sm text-muted">You already passed this check. Pick again if you want the note.</p>
      ) : null}
    </section>
  );
}
