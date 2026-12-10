import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { courseProgress, courses, lessonKey, tracks } from "@/lib/curriculum";
import { RankRings } from "@/components/marks";
import { rankAt, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/learn")({ component: Learn });

function Learn() {
  const hydrated = useProgress((s) => s.hydrated);
  const done = useProgress((s) => s.done);
  const points = useProgress((s) => s.points);
  const streak = useProgress((s) => s.streak);
  const reset = useProgress((s) => s.reset);
  const [armed, setArmed] = useState(false);
  const finished = hydrated && courses.every((c) => courseProgress(done, c).passed === c.lessons.length);
  const score = hydrated ? points : 0;
  const row = hydrated ? streak : 0;
  const { current, next } = rankAt(score);
  const span = next ? next.at - current.at : 1;
  const into = next ? score - current.at : 1;
  const rankWidth = next ? Math.min(100, Math.round((into / span) * 100)) : 100;

  return (
    <div className="flex flex-col gap-14">
      {finished ? (
        <section className="rounded-card border border-ink bg-card px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-mark">Lessons done</p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-tight">You can ask this way every time.</p>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
            For a choice: both sides, then one step you can undo, with a date. For a fact: think like a researcher, then an examiner, then open the page yourself. A number stays inside the group that was measured.
          </p>
        </section>
      ) : null}

      <section className="grid items-center gap-6 rounded-card border border-line bg-card/80 px-5 py-5 sm:grid-cols-[auto_1fr]" aria-label="Rank">
        <RankRings pct={rankWidth} />
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-mark">Rank</p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight">{current.name}</h2>
            </div>
            <p className="text-sm tabular-nums text-muted">{score} points</p>
          </div>
          <div className="h-1 bg-line" aria-hidden>
            <div className="h-full bg-mark" style={{ width: `${rankWidth}%` }} />
          </div>
          <p className="text-sm leading-relaxed text-muted">
            {next ? `${next.at - score} points to ${next.name}. A new lesson check is 10. Three in a row adds 2.` : "Canopy. That is the top rank."}
            {row >= 2 ? ` ${row} in a row.` : ""}
          </p>
        </div>
      </section>

      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-4xl font-semibold tracking-tight">Catalog</h2>
          <p className="max-w-2xl text-base leading-relaxed text-muted">
            Start at 01. The lessons teach three ways to use Grok. The researcher keeps a number inside the group that was measured. The examiner lets the answer be “stay.” The person who has to live the choice opens the page and takes one step that can be undone. Published by XDruid-I ALPHA LLC. The lessons at{" "}
            <a href="https://learn.grok.com/" className="underline" target="_blank" rel="noopener noreferrer">
              learn.grok.com
            </a>
            are published separately.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <article className="rounded-card border border-line bg-card px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-mark">PhD</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">The researcher. In January 2024, median time with an employer was 3.9 years for U.S. wage and salary workers. That is not your offer.</p>
            </article>
            <article className="rounded-card border border-line bg-card px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-mark">Doctorate</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">The examiner. The UK four-day week pilot kept full pay, and staff leaving fell 57 percent. That is not a reason to take a pay cut.</p>
            </article>
            <article className="rounded-card border border-line bg-card px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-mark">Above</p>
              <p className="mt-2 text-sm leading-relaxed text-ink">The person who lives it. Do not resign to “try” the hours. A real test keeps the old pay, in writing, for 30 days.</p>
            </article>
          </div>
        </div>
        {tracks.map((track) => (
          <section key={track.id} aria-labelledby={`track-${track.id}`}>
            <div className="mb-4 flex flex-col gap-1 border-b border-line pb-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 id={`track-${track.id}`} className="font-display text-3xl font-semibold tracking-tight">
                {track.title}
              </h2>
              <p className="max-w-sm text-sm text-muted">{track.blurb}</p>
            </div>
            <ol className="flex flex-col">
              {track.courseIds.map((id) => {
                const course = courses.find((c) => c.id === id);
                if (!course) return null;
                const prog = courseProgress(hydrated ? done : [], course);
                return (
                  <li key={course.id} className="border-b border-line py-5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-mark">
                          {course.num} {course.title}
                        </p>
                        <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">{course.summary}</p>
                      </div>
                      <p className="text-sm text-muted">
                        {hydrated ? `${prog.passed}/${prog.total}` : `${course.lessons.length} lessons`}
                      </p>
                    </div>
                    <ol className="mt-3 flex flex-col">
                      {course.lessons.map((lesson, index) => {
                        const passed = hydrated && done.includes(lessonKey(course.id, lesson.id));
                        return (
                          <li key={lesson.id}>
                            <Link
                              to="/lesson/$courseId/$lessonId"
                              params={{ courseId: course.id, lessonId: lesson.id }}
                              className="flex min-h-11 items-center gap-4 border-t border-line py-2"
                            >
                              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line font-display text-sm text-mark">
                                {index + 1}
                              </span>
                              <span className="min-w-0 flex-1 font-medium">{lesson.title}</span>
                              <span className="text-sm text-muted">{passed ? "Done" : `${lesson.minutes} min`}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ol>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <footer className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm text-muted">Paste the message into Grok. This page does not send it for you.</p>
        {armed ? (
          <button
            type="button"
            className="inline-flex min-h-11 items-center text-sm font-medium text-mark"
            onClick={() => {
              reset();
              setArmed(false);
            }}
          >
            Confirm reset
          </button>
        ) : (
          <button type="button" className="inline-flex min-h-11 items-center text-sm text-muted" onClick={() => setArmed(true)}>
            Reset progress
          </button>
        )}
      </footer>
    </div>
  );
}
