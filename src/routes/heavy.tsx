import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { BotsLesson } from "@/routes/bots";

export const Route = createFileRoute("/heavy")({
  component: HeavyPage,
});

const message = `Question: Should Maya leave a stable job at $92,000, about 50 hours, for a shop of six at $74,000, about 38 hours, if savings cover the $2,100 rent for six months?
Stakes: The $18,000 pay cut is hard to undo. Alex shares the rent. She decides by March 31.
Known: Look up job changes, pay, and hours for 15 years. Order: study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.
Against: The strongest case for staying at $92,000, and the fact that would make her stay.
Middle: Try the $74,000 hours for 30 days. Do not resign yet.
Work this apart, then show where you disagree. Do not smooth it into one answer. Agreement is not proof.
I will open one source before I trust a number. Do not choose for her. Do not invent authors, numbers, or quotes.`;

const modes = [
  { name: "A normal chat", use: "One question, a rewrite, a list. You are still in the room." },
  { name: "Heavy", use: "One hard question you will read and check. Several workers. You wait." },
  { name: "A Bot", use: "A job that repeats in your tools, after you close the laptop.", href: "#bots" },
];

const steps = [
  {
    name: "Save it for a question you will check",
    body: "Heavy spends a team on one question, and it is slower. If you will not open a source, a normal reply is enough.",
    example: "Maya earns $92,000 and works about 50 hours. The offer is $74,000 and about 38 hours, at a shop of six. Savings cover the $2,100 rent for six months. She will open one page before March 31. “Make the resignation warmer” stays in a normal chat.",
  },
  {
    name: "Put the whole problem in the first message",
    body: "The team does not see the chat you meant to have. Choice, what is hard to undo, who else, the date, where to look, the other side, and one move you can undo.",
    example: "“The hard part to undo is an $18,000 pay cut. Alex shares the $2,100 rent. I have to choose by March 31. Look up job changes, pay, and hours for 15 years.”",
  },
  {
    name: "Make them disagree in the open",
    body: "Ask them to work apart, then show where they do not agree. A single polished answer hides the fight. Agreement is not proof.",
    example: "Worker A: stay. The UK pilot kept full pay, so it does not cover Maya’s $18,000 cut. Finding. Worker B: the 3.9-year tenure figure is for the whole country in January 2024, not this shop. Finding. They agree the pages do not say “leave.” They do not pick for Maya.",
  },
  {
    name: "Every line is a finding or a guess",
    body: "Study, then the official page, a review, the news, then posts. If the page cannot be opened, the line says missing.",
    example: "“People on shorter hours quit less.” Finding only where pay was kept: staff leaving fell 57 percent in the 2022 UK pilot. It is a guess, and a bad one, if someone uses that sentence to justify an $18,000 cut.",
  },
  {
    name: "You still open one page",
    body: "More workers do not open it for you. If a line does not match the page, the line is wrong.",
    example: "The team wrote “median time in a job is 4.1 years.” Maya opens the Bureau of Labor Statistics page. That 4.1 is January 2022. The January 2024 figure is 3.9 years, for wage and salary workers nationwide. She writes back: the number was old, and it still does not cover her offer.",
  },
];

function HeavyPage() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-mark">Grok Heavy</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">A team on one hard question.</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          Heavy is the team-of-experts mode. Several workers take the same question. You wait, then you read where they split. Saying “use Heavy” only changes the voice. The plan that includes it is shown in the app.
        </p>
      </header>

      <section className="grid gap-3 md:grid-cols-3">
        {modes.map((mode) => (
          <article key={mode.name} className="rounded-card border border-line bg-card px-4 py-4">
            <h2 className="font-display text-xl font-semibold tracking-tight">{mode.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink">{mode.use}</p>
            {"href" in mode ? (
              <a href={mode.href} className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-mark underline">
                How to brief a Bot
              </a>
            ) : null}
          </article>
        ))}
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-card border border-dashed border-line bg-card px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">A weak team answer</p>
          <p className="mt-3 text-base leading-relaxed text-ink">You should leave the $92,000 job. The research agrees the shorter hours are worth an $18,000 cut, and Alex will be fine.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">No page, no split, and they chose for Maya. Five workers repeating that sentence is still one unchecked guess.</p>
        </article>
        <article className="rounded-card border border-ink bg-card px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-mark">What you want back</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-ink">
            <li>Stay. The hours research kept full pay. It does not cover an $18,000 cut. Finding. UK four-day week pilot, Autonomy, 2023.</li>
            <li>The median stay with an employer was 3.9 years in January 2024, for wage and salary workers in the whole country. Finding. Bureau of Labor Statistics. It is not about this shop of six, and it is not a reason to take $74,000.</li>
            <li>Try 30 days only if the new hours keep the $92,000 pay in writing. We do not choose. Maya decides by March 31. Alex shares the $2,100 rent.</li>
          </ul>
        </article>
      </div>

      <ol className="flex flex-col gap-4">
        {steps.map((step, index) => (
          <li key={step.name} className="rounded-card border border-line bg-card px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-mark">{index + 1}</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">{step.name}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink">{step.body}</p>
            <p className="mt-3 max-w-3xl rounded-card border border-line bg-paper px-3 py-3 text-sm leading-relaxed">
              <span className="font-semibold text-mark">Example. </span>
              {step.example}
            </p>
          </li>
        ))}
      </ol>

      <section className="overflow-hidden rounded-card border border-ink bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <h2 className="font-display text-xl font-semibold tracking-tight">One message for the team</h2>
          <button
            type="button"
            onClick={() => void copy()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink px-4 text-sm font-medium"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed">{message}</pre>
      </section>
      <BotsLesson />
    </div>
  );
}
