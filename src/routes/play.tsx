import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { RankRings } from "@/components/marks";
import { rounds } from "@/lib/play";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/play")({ component: PlayPage });

function PlayPage() {
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<{ you: string; grok: string; good: boolean }[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [gain, setGain] = useState(0);
  const recordBest = useProgress((s) => s.recordBest);
  const done = step >= rounds.length;
  const round = rounds[step];
  const score = log.filter((row) => row.good).length;

  useEffect(() => {
    if (!done) return;
    setGain(recordBest("play", score));
  }, [done, score, recordBest]);

  function choose(id: string) {
    if (!round || picked) return;
    const move = round.moves.find((item) => item.id === id);
    if (!move) return;
    setPicked(id);
    setLog((rows) => [...rows, { you: move.you, grok: move.grok, good: move.good }]);
  }

  function next() {
    setPicked(null);
    setStep((n) => n + 1);
  }

  function reset() {
    setStep(0);
    setLog([]);
    setPicked(null);
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-mark">Practice</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Practice the two messages.</h1>
        </div>
        <RankRings pct={done ? (score / 3) * 100 : (step / rounds.length) * 100} />
      </header>
      <p className="-mt-2 text-base leading-relaxed text-muted">
          A post makes a claim about studying. First ask a real question. Then refuse a blog. Then ask for pros, cons, and a middle option. Pick one and read what comes back.
          {log.length > 0 ? ` ${score} strong so far.` : ""}
        </p>

      {done ? (
        <section className="rounded-card border border-ink bg-card px-4 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-mark">Thread score</p>
          <p className="mt-2 font-display text-4xl font-semibold tabular-nums">
            {score}
            <span className="text-2xl text-muted">/3</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink">
            {score === 3
              ? "You asked a real question, refused the easy source, and left with a plan. Use those three moves every time."
              : "The misses ask for a vibe, a smarter tone, or a hack. Run it again and pick the third choice."}
          </p>
          {gain > 0 ? <p className="mt-2 text-sm font-medium text-mark">+{gain} points. New best.</p> : null}
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex min-h-11 items-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink"
              onClick={reset}
            >
              Run it again
            </button>
            <Link
              to="/lesson/$courseId/$lessonId"
              params={{ courseId: "inquiry", lessonId: "question" }}
              className="inline-flex min-h-11 items-center text-sm font-medium text-ink"
            >
              Read the PhD-level lesson
            </Link>
          </div>
        </section>
      ) : round ? (
        <section className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Move {step + 1} of {rounds.length}
          </p>
          <h2 className="font-display text-2xl font-semibold tracking-tight">{round.setup}</h2>
          <div className="flex flex-col gap-2">
            {round.moves.map((move) => {
              const on = picked === move.id;
              return (
                <button
                  key={move.id}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => choose(move.id)}
                  className={`min-h-11 rounded-card border px-4 py-3 text-left text-sm font-medium transition-colors disabled:cursor-default ${on ? "border-ink bg-card" : "border-line bg-paper hover:border-ink"}`}
                >
                  {move.label}
                </button>
              );
            })}
          </div>
          {picked ? (
            <div className="rise">
              <p className="text-sm leading-relaxed text-ink">{round.moves.find((move) => move.id === picked)?.why}</p>
              <button
                type="button"
                className="mt-3 inline-flex min-h-11 items-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink"
                onClick={next}
              >
                {step === rounds.length - 1 ? "See the score" : "Next move"}
              </button>
            </div>
          ) : null}
        </section>
      ) : null}

      {log.length > 0 ? (
        <ol className="flex flex-col gap-3" aria-live="polite">
          {log.map((row, index) => (
            <li key={index} className="rise flex flex-col gap-3">
              <Bubble who="You" text={row.you} strong={false} />
              <Bubble who="Grok" text={row.grok} strong />
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}

function Bubble({ who, text, strong }: { who: string; text: string; strong: boolean }) {
  return (
    <div className={`rounded-card border px-4 py-3 ${strong ? "border-ink bg-card" : "ml-6 border-line bg-paper sm:ml-10"}`}>
      <p className={`text-xs font-semibold uppercase tracking-widest ${strong ? "text-mark" : "text-muted"}`}>{who}</p>
      <p className="mt-1 text-sm leading-relaxed text-ink">{text}</p>
    </div>
  );
}
