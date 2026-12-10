import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { BriefBuilder } from "@/components/builder";
import { Heights } from "@/components/heights";
import { LineSteps } from "@/components/lines";
import { GrowthPlate } from "@/components/marks";
import { ViceVersa } from "@/components/columns";

export const Route = createFileRoute("/")({ component: Home });

const starter = `Question: [the choice, so the answer can be no].
Stakes: what is hard to undo, who else is affected, and the date you must choose by.

Known: look it up before you write. Trust this order: original study, official page, review, news, posts. If you cannot open it, write missing.
Answer the known part as lines: claim, source, date, what it measured, who it does not cover, finding or guess.
Against: the strongest case for the other path, and whether a real source supports it.
Middle: one move I can undo, what I will not do, the date I look again, and what would make me switch.
I will open one source before I trust a number. Do not choose for me. Do not invent authors, numbers, or quotes. I will come back with what I did.`;

function Home() {
  return (
    <div className="flex flex-col gap-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col gap-3">
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl">
            Growth with Grok
          </h1>
          <p className="max-w-xl font-display text-2xl leading-snug text-ink">How to get a much better answer.</p>
          <p className="max-w-xl text-base leading-relaxed text-ink">
            Published by XDruid-I ALPHA LLC. For a job, a move, a treatment, the money, or whether to stay. A much better answer is one you can check. It names the choice, what you could lose, where the facts came from, the strongest case against you, and one step you can undo.
          </p>
          <ol className="mt-1 flex max-w-xl list-none flex-col gap-2 text-base leading-relaxed text-ink">
            <li>
              <span className="mr-2 font-medium tabular-nums text-mark">01</span>Say the choice so the answer is allowed to be no.
            </li>
            <li>
              <span className="mr-2 font-medium tabular-nums text-mark">02</span>Say what you could lose, who else it affects, and the date.
            </li>
            <li>
              <span className="mr-2 font-medium tabular-nums text-mark">03</span>Tell it where to look. A study first, then the official page, a review, the news, then posts. Label a guess.
            </li>
            <li>
              <span className="mr-2 font-medium tabular-nums text-mark">04</span>Ask for the strongest case against you.
            </li>
            <li>
              <span className="mr-2 font-medium tabular-nums text-mark">05</span>Ask for one step you can undo, and the fact that would change your mind.
            </li>
          </ol>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Send those five lines. Then open one page yourself. If a line does not match the page, the line is wrong. For a team on one hard question, use <Link to="/heavy" className="underline">Heavy</Link>. The lessons at{" "}
            <a href="https://learn.grok.com/" className="underline" target="_blank" rel="noopener noreferrer">
              learn.grok.com
            </a>{" "}
            are separate.
          </p>
        </div>
        <GrowthPlate />
      </section>

      <section className="flex flex-col gap-5" aria-labelledby="height">
        <h2 id="height" className="font-display text-4xl font-semibold tracking-tight">
          How good the answer can get
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          There are three ways to use Grok, and each one is a real job of thinking. First, like a researcher: a number stays inside the group that was measured. Next, like an examiner: the reply is allowed to tell you to stay. Last, like the person who has to live it: you open one page, and you take only a step you can undo. A much better answer is that discipline, not a fancier voice.
        </p>
        <Heights open />
      </section>

      <section className="flex flex-col gap-5" aria-labelledby="lines">
        <h2 id="lines" className="font-display text-4xl font-semibold tracking-tight">
          The five lines to send
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          Use one real choice, such as a job, a move, or a bill. Send these five lines in order. Leave one out and the reply can sound smart and still be wrong.
        </p>
        <LineSteps open />
      </section>

      <section className="flex flex-col gap-5" aria-labelledby="sides">
        <h2 id="sides" className="font-display text-4xl font-semibold tracking-tight">
          Ask it both ways
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          Ask about leaving. Ask the same question about staying. Then ask for a middle step you could do this week. If a reason only works one way, it was a speech.
        </p>
        <ViceVersa open />
      </section>

      <section className="flex flex-col gap-5" aria-labelledby="build">
        <h2 id="build" className="font-display text-4xl font-semibold tracking-tight">
          Weak ask, clearer ask
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          Same choice. The weak line cannot be checked. The clearer line can. Then fill in the blank and paste it into Grok.
        </p>
        <BriefBuilder open />
        <PasteBox label="Fill this in" text={starter} />
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link
            to="/lesson/$courseId/$lessonId"
            params={{ courseId: "inquiry", lessonId: "heights" }}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-mark underline-offset-4 hover:underline"
          >
            Read the lesson
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            to="/example"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink"
          >
            Watch the example
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            to="/play"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink"
          >
            Practice in a chat
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}

function PasteBox({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="overflow-hidden rounded-card border border-ink bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <p className="text-sm font-medium">{label}</p>
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed text-ink">{text}</pre>
    </div>
  );
}
