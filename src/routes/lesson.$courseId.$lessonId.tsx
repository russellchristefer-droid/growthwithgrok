import { createFileRoute, Link } from "@tanstack/react-router";
import { Blocks } from "@/components/blocks";
import { BriefBuilder } from "@/components/builder";
import { ViceVersa } from "@/components/columns";
import { Heights } from "@/components/heights";
import { LineSteps } from "@/components/lines";
import { RankRings } from "@/components/marks";
import { findLesson, neighbors } from "@/lib/curriculum";

export const Route = createFileRoute("/lesson/$courseId/$lessonId")({
  component: LessonPage,
});

function LessonPage() {
  const { courseId, lessonId } = Route.useParams();
  const found = findLesson(courseId, lessonId);

  if (!found) {
    return (
      <div>
        <h1 className="font-display text-4xl font-semibold">That lesson is not on the list.</h1>
        <Link to="/learn" className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-mark">
          Back to the catalog
        </Link>
      </div>
    );
  }

  const { course, lesson, index } = found;
  const { prev, next } = neighbors(courseId, lessonId);

  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-8">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link to="/learn" className="inline-flex min-h-11 items-center text-sm text-muted">
            Catalog
          </Link>
          <p className="text-xs font-semibold uppercase tracking-widest text-mark">
            Lesson {index + 1} of {course.lessons.length}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{lesson.title}</h1>
          <p className="mt-2 text-sm text-muted">{lesson.minutes} min read</p>
        </div>
        <RankRings pct={Math.round(((index + 1) / course.lessons.length) * 100)} />
      </header>
      <Blocks blocks={lesson.blocks} courseId={course.id} lessonId={lesson.id} />
      {course.id === "inquiry" && lesson.id === "heights" ? (
        <div className="flex flex-col gap-8">
          <Heights />
          <LineSteps />
        </div>
      ) : null}
      {course.id === "talk" && lesson.id === "three" ? <ViceVersa /> : null}
      {course.id === "turn" && lesson.id === "message" ? <BriefBuilder /> : null}
      <nav className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
        {prev ? (
          <Link
            to="/lesson/$courseId/$lessonId"
            params={{ courseId: prev.course.id, lessonId: prev.lesson.id }}
            className="inline-flex min-h-11 items-center text-sm font-medium text-ink"
          >
            Previous: {prev.lesson.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to="/lesson/$courseId/$lessonId"
            params={{ courseId: next.course.id, lessonId: next.lesson.id }}
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink"
          >
            Next: {next.lesson.title}
          </Link>
        ) : (
          <Link
            to="/lab"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink"
          >
            Take it to the lab
          </Link>
        )}
      </nav>
    </article>
  );
}
