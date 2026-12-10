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
      <p className="text-sm leading-relaxed text-muted">
        Music under the video: Bossa Nova Jazz by hitslab, via Pixabay.
      </p>
    </div>
  );
}
