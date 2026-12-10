import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export const Route = createFileRoute("/example")({
  component: ExamplePage,
});

const message = `Question: Should I leave my stable job for a smaller one with better hours, if rent is covered for six months?
Stakes: The pay cut is hard to undo. My partner shares the rent. I decide by March 31.
Known: Look up job changes, pay, and hours for 15 years. If you cannot open it, write missing.
Against: The strongest case for staying, and whether a source I can open supports it.
Middle: Try the new hours for 30 days. Do not quit yet. Check the rent on day 30.
I will open one source before I trust a number. Do not choose for me.`;

const chapters = [
  { t: 0, name: "The choice", line: "A stable job, or a smaller one with better hours. Rent is covered for six months." },
  { t: 7.5, name: "Question", line: "Should I leave my stable job for a smaller one with better hours, if rent is covered for six months?" },
  { t: 15, name: "Stakes", line: "The pay cut is hard to undo. My partner shares the rent. I have to decide by March 31." },
  { t: 22.5, name: "Look it up", line: "Look up job changes, pay, and hours for 15 years. If you cannot open the page, write missing." },
  { t: 30, name: "Other side", line: "What is the strongest case for staying, and does a source I can open support it?" },
  { t: 37.5, name: "Next step", line: "Try the new hours for 30 days. Do not quit yet. I will check the rent on day 30." },
  { t: 45, name: "The message", line: "All five lines, ready to paste. Then open one source before you trust a number." },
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
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Watch one ask, filled in.</h1>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          One job choice, line by line, with a soft tune under it. Jump to a line, pause, and use that sentence on your own question. Nothing is sent.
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
        <source src="/example.mp4?v=6" type="video/mp4" />
      </video>

      <div className="flex flex-col gap-3">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Jump to a line</h2>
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
