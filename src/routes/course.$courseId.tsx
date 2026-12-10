import { createFileRoute, Link } from "@tanstack/react-router";
import { courseProgress, getCourse, lessonKey } from "@/lib/curriculum";
import { useProgress } from "@/lib/progress";

export const Route = createFileRoute("/course/$courseId")({
  component: CoursePage,
});

function CoursePage() {
  const { courseId } = Route.useParams();
  const course = getCourse(courseId);
  const hydrated = useProgress((s) => s.hydrated);
  const done = useProgress((s) => s.done);

  if (!course) {
    return (
      <div>
        <h1 className="font-display text-4xl font-semibold">That course is not in the catalog.</h1>
        <Link to="/learn" className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-mark">
          Back to the catalog
        </Link>
      </div>
    );
  }

  const prog = courseProgress(hydrated ? done : [], course);
  const next = course.lessons.find((l) => !done.includes(lessonKey(course.id, l.id))) ?? course.lessons[0];

  return (
    <article className="flex flex-col gap-8">
      <div>
        <Link to="/learn" className="inline-flex min-h-11 items-center text-sm text-muted">
          Catalog
        </Link>
        <p className="text-xs font-semibold uppercase tracking-widest text-mark">Course {course.num}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{course.title}</h1>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{course.summary}</p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        {next ? (
          <Link
            to="/lesson/$courseId/$lessonId"
            params={{ courseId: course.id, lessonId: next.id }}
            className="inline-flex min-h-11 items-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink"
          >
            {prog.passed > 0 && prog.passed < prog.total ? "Continue" : prog.passed === prog.total ? "Review" : "Start"}
          </Link>
        ) : null}
        <p className="text-sm text-muted">
          {hydrated ? `${prog.passed} of ${prog.total} checks passed` : `${course.lessons.length} lessons`}
        </p>
      </div>

      <section>
        <h2 className="font-display text-2xl font-semibold">You will be able to</h2>
        <ul className="mt-3 flex flex-col gap-2 border-l-2 border-mark pl-4">
          {course.outcomes.map((item) => (
            <li key={item} className="text-base leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <ol className="flex flex-col border-t border-line">
        {course.lessons.map((lesson, index) => {
          const passed = hydrated && done.includes(lessonKey(course.id, lesson.id));
          return (
            <li key={lesson.id} className="border-b border-line">
              <Link
                to="/lesson/$courseId/$lessonId"
                params={{ courseId: course.id, lessonId: lesson.id }}
                className="flex min-h-16 items-center gap-4 py-4"
              >
                <span className="w-8 font-display text-xl text-muted">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-medium">{lesson.title}</span>
                  <span className="text-sm text-muted">{lesson.minutes} min</span>
                </span>
                <span className="text-sm text-muted">{passed ? "Passed" : "Open"}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </article>
  );
}
