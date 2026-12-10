import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useProgress, l as getCourse, o as courseProgress, r as Route$1, u as lessonKey } from "./router-BPQ7t_oe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/course._courseId-DYpFOjtA.js
var import_jsx_runtime = require_jsx_runtime();
function CoursePage() {
	const { courseId } = Route$1.useParams();
	const course = getCourse(courseId);
	const hydrated = useProgress((s) => s.hydrated);
	const done = useProgress((s) => s.done);
	if (!course) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-4xl font-semibold",
		children: "That course is not in the catalog."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "mt-4 inline-flex min-h-11 items-center text-sm font-medium text-mark",
		children: "Back to the catalog"
	})] });
	const prog = courseProgress(hydrated ? done : [], course);
	const next = course.lessons.find((l) => !done.includes(lessonKey(course.id, l.id))) ?? course.lessons[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "inline-flex min-h-11 items-center text-sm text-muted",
					children: "Catalog"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-semibold uppercase tracking-widest text-mark",
					children: ["Course ", course.num]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl",
					children: course.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-xl text-lg leading-relaxed text-muted",
					children: course.summary
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-4",
				children: [next ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/lesson/$courseId/$lessonId",
					params: {
						courseId: course.id,
						lessonId: next.id
					},
					className: "inline-flex min-h-11 items-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink",
					children: prog.passed > 0 && prog.passed < prog.total ? "Continue" : prog.passed === prog.total ? "Review" : "Start"
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: hydrated ? `${prog.passed} of ${prog.total} checks passed` : `${course.lessons.length} lessons`
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-semibold",
				children: "You will be able to"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-2 border-l-2 border-mark pl-4",
				children: course.outcomes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-base leading-relaxed",
					children: item
				}, item))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col border-t border-line",
				children: course.lessons.map((lesson, index) => {
					const passed = hydrated && done.includes(lessonKey(course.id, lesson.id));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "border-b border-line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/lesson/$courseId/$lessonId",
							params: {
								courseId: course.id,
								lessonId: lesson.id
							},
							className: "flex min-h-16 items-center gap-4 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-8 font-display text-xl text-muted",
									children: String(index + 1).padStart(2, "0")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-lg font-medium",
										children: lesson.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm text-muted",
										children: [lesson.minutes, " min"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted",
									children: passed ? "Passed" : "Open"
								})
							]
						})
					}, lesson.id);
				})
			})
		]
	});
}
//#endregion
export { CoursePage as component };
