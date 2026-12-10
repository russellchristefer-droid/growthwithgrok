import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export const Route = createFileRoute("/bots")({
  beforeLoad: () => {
    throw redirect({ to: "/heavy", hash: "bots" });
  },
});



const brief = `Name: Brief.
Job: The 7:30 weekday note.
Description: Read today’s calendar and unread mail only. Return the meetings, then up to three replies as drafts. Each draft names the message it answers, as with Sam on invoice 4418.
Never: Do not send, delete, buy, or post. If today’s calendar or mail will not open, write missing. Do not copy Tuesday’s meetings into Wednesday.`;

const steps = [
  {
    name: "A chat stops. A Bot keeps going.",
    body: "Use a chat for one question. Use a Bot for a job that repeats in your email, calendar, or files, and that can still be running when the laptop is shut.",
    example: "“Should Maya take the $74,000 offer?” stays in chat. “Weekday at 7:30, read today’s calendar and unread mail, and leave me drafts” is a Bot. It can still be writing when the laptop is shut.",
  },
  {
    name: "Two people, not a department.",
    body: "A Chief of Staff and one specialist. The Chief of Staff can route and bring the summary. If the task is obviously the specialist’s, go straight there. Add a third only when you can say, in one sentence, why these two cannot do it.",
    example: "The Chief of Staff is named Brief. It only does the 7:30 note. A second Bot, named Accounts, only reads the customer folder for Northwind. You do not add a third called Helper.",
  },
  {
    name: "Four lines, and Never is the one that counts.",
    body: "Name, the one job, what it reads and returns, and the line it does not cross. Ask it to remember them. A Bot with no Never line will eventually send something.",
    example: "Never: do not send, not even the reply to Sam about invoice 4418. If today’s calendar will not open, write missing. Do not copy Tuesday’s 9:00 stand-up into Wednesday.",
  },
  {
    name: "The first task sends nothing.",
    body: "Four parts: what done looks like, which sources and no others, what it must not do, and the shape of the hand-back. Pick work that repeats and that you can check before anyone else sees it.",
    example: "Done on Wednesday: the 9:00 stand-up, the 11:30 with Priya, and three drafts. One draft answers Sam on invoice 4418 and says it was not sent. “Handle my inbox” is not a finished task.",
  },
  {
    name: "Read it the way you would read a new hire.",
    body: "Did it finish without a nudge? Did proof come with it? Would you forward it as it is? The same correction twice becomes a saved rule. Fixing it yourself teaches nothing. A long chat forgets. A saved rule does not.",
    example: "It added a 2:00 with Alex that is not on Wednesday’s calendar. You reply: if it is not on today’s calendar, do not add it. Save that rule. Thursday has no 2:00 unless the calendar says so.",
  },
  {
    name: "Watch it work, then make it repeat.",
    body: "When one run is right, save the method as a skill and try a second day. Only then set a routine. A good routine stays quiet when nothing changed, and it says so. Watch three runs. If a source fails, it says missing instead of reusing yesterday.",
    example: "Monday and Tuesday both named the 9:00 stand-up and left Sam’s draft unsent. Wednesday’s mail has nothing new, so the 7:30 note says “nothing new” and does not repeat Tuesday’s three drafts.",
  },
  {
    name: "It stops before anything leaves.",
    body: "Send, publish, buy, delete, and sign always ask you first. You are not set up until you have watched it stop. You take over for a password or a code. Your Bots share one computer, so a login on one is open to the others. Connect only the tools that job needs.",
    example: "The 7:30 note shows a draft to Sam: “Invoice 4418 is with Priya, I’ll confirm Friday.” The send stays with you. You watched it stop. You typed the mailbox password yourself. Accounts can now open that same mailbox, so you do not also connect the bank.",
  },
];

export function BotsLesson() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div id="bots" className="flex scroll-mt-24 flex-col gap-10 border-t border-line pt-12">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-mark">Bots</p>
        <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">A teammate with one job.</h2>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          A Bot works in your tools and keeps going after you close the laptop. Start with a brief you would give a new hire, and a first task that cannot send anything. A hard question you check once is the team above.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-card border border-dashed border-line bg-card px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">A brief that will go wrong</p>
          <p className="mt-3 text-base leading-relaxed text-ink">You are my assistant. Handle email, the calendar, posts, and the Northwind folder. Use your judgment, and send what looks ready.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">No source list, no Never line. On Wednesday it can send Sam a note about invoice 4418 that you have not read.</p>
        </article>
        <article className="rounded-card border border-ink bg-card px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-mark">A result you can trust</p>
          <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-ink">
            <li>9:00 stand-up. 11:30 with Priya. Source: Wednesday’s calendar.</li>
            <li>Draft to Sam: “Invoice 4418 is with Priya, I’ll confirm Friday.” Not sent. Source: Sam’s mail today.</li>
            <li>Northwind folder: missing. Tuesday’s notes were not copied in.</li>
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-muted">It finished, the proof is on the line, and you would not forward the missing one.</p>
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
          <h2 className="font-display text-xl font-semibold tracking-tight">The brief to paste first</h2>
          <button
            type="button"
            onClick={() => void copy()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink px-4 text-sm font-medium"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed">{brief}</pre>
      </section>
    </div>
  );
}
