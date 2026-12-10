import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export const Route = createFileRoute("/example")({
  component: ExamplePage,
});

const message = `Question: Should I leave a stable job for a smaller one that pays less but fits my hours, if rent is covered for six months?
Known: Look up job changes, pay, and hours for 15 years. Study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.
Stakes: The pay cut is hard to undo. My partner shares the rent. I decide by March 31.
Against: The strongest case for staying, and whether a source I can open supports it. What fact would make me stay?
Middle: Try the new hours for 30 days. Do not quit yet. I look again on day 30.
I will open one source before I trust a number. Do not choose for me. I will come back with what I did, and what the plan got wrong.`;

const answers = [
  {
    name: "PhD",
    craft: "The researcher",
    rule: "Use Grok the way a reviewer uses a paper. A number belongs to the people who were measured. It becomes yours only if you are one of them.",
    use: "Ask for the finding, the page, the date, what was measured, and who it leaves out. Do not ask it to sound educated.",
    lines: [
      "Finding. U.S. Bureau of Labor Statistics, January 2024. Wage and salary workers had been with their employer a median of 3.9 years, down from 4.1 years in January 2022. Measured: time already spent in the current job, across the country. Not measured: whether you should take a pay cut.",
      "Finding, inside its fence. Autonomy, UK four-day week pilot, June to December 2022, published February 2023. About 2,900 workers at 61 companies kept full pay, and staff leaving fell 57 percent. A 2026 review in the Scandinavian Journal of Work, Environment & Health looked at shorter hours with pay kept, and most studies reported better balance and mental health.",
      "The fence. Both pages study shorter hours at the same pay. Your offer pays less. A 15-year study of people who cut their pay for hours is not here. Missing. A researcher stops at that fence. A weak use of Grok jumps it and says “leave.”",
    ],
  },
  {
    name: "Doctorate",
    craft: "The examiner, with the household books",
    rule: "Use Grok the way a committee uses a defense. The claim has to be able to fail. The person who shares the cost gets a vote.",
    use: "Give the hard-to-undo part, who else it hits, and the date. Then ask for the strongest case against you, tied to a page. If it cannot say “stay,” it is cheering, not examining.",
    lines: [
      "The claim “leave for the hours” fails. The hours evidence kept the paycheck. The pay cut is the part you cannot easily undo, and your partner shares the rent. Six months of covered rent is your cushion. It is not a result in those studies.",
      "The strongest case for staying is that misuse. Taking the 57 percent, or the 3.9 years, as a reason to earn less staples a finding onto a life it did not measure. No opened page says the lower pay covers two people in month seven.",
      "What would change the verdict: after month six, the lower pay does not cover your half of the rent, so you stay. Or the smaller job writes down 30 days at your current pay, so a trial is fair. Until one of those is true, the defense is “stay through March 31.”",
    ],
  },
  {
    name: "Above a doctorate",
    craft: "The person who has to live it",
    rule: "Use Grok the way a careful lead uses a draft. It can design the test. It cannot run the test, sign the notice, or sit with the person who shares the rent.",
    use: "Ask for one step you can undo, the date you look again, and the fact that stops you. Then you open the page. If the line and the page disagree, the line is wrong.",
    lines: [
      "Do not resign. The test is 30 days of the new hours at the old pay, in writing. If the smaller job will not write that down, there is no test. Keep the stable job. Quitting first is not a trial. It is the outcome.",
      "On day 30, put the offered pay next to the rent you share. Move only if that pay still covers both of you after the six months. That stop rule is the household’s, not Grok’s.",
      "You open two pages yourself: the Bureau of Labor Statistics note of 11 October 2024, and Autonomy’s February 2023 pilot report. Come back with what they actually say. A reply that chose the job for you did the one part that was yours.",
    ],
  },
] as const;

const chapters = [
  { t: 0, name: "The aim", line: "One job, three heights. Each height keeps the lines from the one before it." },
  { t: 8.5, name: "Do not send this", line: "“Use PhD-level knowledge.” Nothing in it can be no. It only changes the voice." },
  { t: 17, name: "PhD", line: "Should I leave a stable job for a smaller one that pays less but fits my hours, if rent is covered for six months?" },
  { t: 25.5, name: "The record", line: "Look up job changes, pay, and hours for 15 years. Missing if you cannot open it. Finding or guess." },
  { t: 34, name: "Doctorate", line: "The pay cut, the partner who shares the rent, and March 31. The reply is allowed to say stay." },
  { t: 42.5, name: "The other side", line: "The strongest case for staying, and the fact that would make you stay." },
  { t: 51, name: "Above a doctorate", line: "Thirty days at the new hours. Open one source. If the line does not match the page, the line is wrong." },
  { t: 59.5, name: "The message", line: "Every height, labeled, in one reading." },
  { t: 76.5, name: "Now you", line: "Pause. Keep every line. Change only the choice." },
] as const;

function ExamplePage() {
  const video = useRef<HTMLVideoElement>(null);
  const [copied, setCopied] = useState(false);
  const [at, setAt] = useState(0);

  function jump(time: number) {
    const node = video.current;
    if (!node) return;
    node.currentTime = time;
    setAt(time);
    void node.play();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const current = chapters.reduce((pick, chapter) => (at + 0.2 >= chapter.t ? chapter : pick), chapters[0]);

  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-mark">Example</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Watch one ask, at three heights.</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          The same job, in time with the music. First the ask that cannot be wrong, then a PhD, a doctorate, and above that. Each height keeps the last. Nothing is sent.
        </p>
      </header>

      <video
        ref={video}
        className="w-full overflow-hidden rounded-card border border-ink bg-ink"
        controls
        playsInline
        preload="metadata"
        poster="/example-poster.jpg"
        onTimeUpdate={(event) => setAt(event.currentTarget.currentTime)}
      >
        <source src="/example.mp4?v=8" type="video/mp4" />
      </video>

      <div className="flex flex-col gap-3">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Jump to a height</h2>
        <ol className="flex flex-col gap-2">
          {chapters.map((chapter, index) => {
            const on = chapter.name === current.name;
            return (
              <li key={chapter.name}>
                <button
                  type="button"
                  aria-current={on}
                  onClick={() => jump(chapter.t)}
                  className={`flex w-full min-h-11 flex-col items-start rounded-card border px-4 py-3 text-left ${on ? "border-ink bg-card" : "border-line bg-card/70"}`}
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-mark">
                    {index === 0 ? "Start" : index} · {chapter.name}
                  </span>
                  <span className="mt-1 text-sm leading-relaxed text-ink">{chapter.line}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <section className="overflow-hidden rounded-card border border-ink bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <p className="text-sm font-medium">The message in the video</p>
          <button type="button" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium" onClick={copy}>
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed">{message}</pre>
      </section>

      <section className="flex flex-col gap-4">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight">How to use Grok at each height</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            The job in the video is the worked case. Each height is a different job of thinking. The researcher fences the number. The examiner lets the claim fail. You run the only step that can be undone. The pages are real. The verdict is a sample, not advice about your job.
          </p>
        </div>
        {answers.map((answer) => (
          <article key={answer.name} className="rounded-card border border-line bg-card px-5 py-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-mark">{answer.name}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{answer.craft}</h3>
            <p className="mt-3 text-base leading-relaxed text-ink">{answer.rule}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{answer.use}</p>
            <ul className="mt-4 flex flex-col gap-2 border-t border-line pt-3">
              {answer.lines.map((line) => (
                <li key={line} className="text-sm leading-relaxed text-ink">
                  {line}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <p className="text-sm leading-relaxed text-muted">
        Music under the video: Bossa Nova Jazz by hitslab, via Pixabay.
      </p>
    </div>
  );
}
