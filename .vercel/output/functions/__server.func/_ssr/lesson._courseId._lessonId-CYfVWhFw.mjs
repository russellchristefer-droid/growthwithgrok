import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Copy, r as Check } from "../_libs/lucide-react.mjs";
import { a as useProgress, c as findLesson, d as neighbors, n as Route, u as lessonKey } from "./router-BPQ7t_oe.mjs";
import { t as ThreeColumns } from "./columns-C8CAz73L.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lesson._courseId._lessonId-CYfVWhFw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Blocks({ blocks, courseId, lessonId }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-col gap-6",
		children: blocks.map((block, i) => {
			if (block.type === "p") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-base leading-relaxed text-ink sm:text-lg",
				children: block.text
			}, i);
			if (block.type === "h") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-semibold tracking-tight text-ink",
				children: block.text
			}, i);
			if (block.type === "list") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2 border-l-2 border-mark pl-4",
				children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "text-base leading-relaxed text-ink",
					children: item
				}, item))
			}, i);
			if (block.type === "note") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "rounded-card border border-line bg-card px-4 py-4 sm:px-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-widest text-mark",
					children: block.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-base leading-relaxed text-ink",
					children: block.text
				})]
			}, i);
			if (block.type === "compare") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compare, {
				weak: block.weak,
				strong: block.strong,
				why: block.why
			}, i);
			if (block.type === "copy") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyBlock, {
				label: block.label,
				text: block.text
			}, i);
			if (block.type === "columns") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreeColumns, {
				pros: block.pros,
				cons: block.cons,
				middle: block.middle
			}, i);
			if (block.type === "exchange") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Exchange, { turns: block.turns }, i);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCard, {
				courseId,
				lessonId,
				block
			}, i);
		})
	});
}
function Compare({ weak, strong, why }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptFace, {
					kicker: "Loose",
					body: weak,
					tone: "weak"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PromptFace, {
					kicker: "Use this",
					body: strong,
					tone: "strong"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 self-start text-sm font-medium text-mark underline decoration-mark/40 underline-offset-4",
				onClick: () => setOpen((v) => !v),
				"aria-expanded": open,
				children: open ? "Hide the reason" : "Why this one works"
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
				className: "text-sm leading-relaxed text-muted",
				children: why
			}) : null
		]
	});
}
function PromptFace({ kicker, body, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-card border px-4 py-4 ${tone === "strong" ? "border-ink bg-card" : "border-line bg-paper"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `text-xs font-semibold uppercase tracking-widest ${tone === "strong" ? "text-ink" : "text-muted"}`,
			children: kicker
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm leading-relaxed text-ink",
			children: body
		})]
	});
}
function Exchange({ turns }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "flex flex-col gap-3",
		"aria-label": "Example exchange",
		children: turns.map((turn, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: `rounded-card border px-4 py-4 ${turn.who === "grok" ? "border-ink bg-card" : "border-line bg-paper"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `text-xs font-semibold uppercase tracking-widest ${turn.who === "grok" ? "text-mark" : "text-muted"}`,
				children: turn.who === "grok" ? "Grok" : "You"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-ink",
				children: turn.text
			})]
		}, index))
	});
}
function CopyBlock({ label, text }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-card border border-line bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 border-b border-line px-4 py-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-widest text-muted",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-ink",
				onClick: async () => {
					try {
						await navigator.clipboard.writeText(text);
						setCopied(true);
						window.setTimeout(() => setCopied(false), 1600);
					} catch {
						setCopied(false);
					}
				},
				children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
					className: "h-4 w-4",
					"aria-hidden": true
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
					className: "h-4 w-4",
					"aria-hidden": true
				}), copied ? "Copied" : "Copy"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "overflow-x-auto whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed text-ink",
			children: text
		})]
	});
}
function CheckCard({ courseId, lessonId, block }) {
	const id = lessonKey(courseId, lessonId);
	const already = useProgress((s) => s.done.includes(id));
	const clearCheck = useProgress((s) => s.clearCheck);
	const miss = useProgress((s) => s.miss);
	const streak = useProgress((s) => s.streak);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const choice = picked;
	const correct = choice === block.answer;
	(0, import_react.useEffect)(() => {
		if (choice === null) return;
		if (choice === block.answer) clearCheck(id);
		else miss();
	}, [
		choice,
		block.answer,
		id,
		clearCheck,
		miss
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-card border border-ink bg-card px-4 py-5 sm:px-5",
		"aria-label": "Check",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-widest text-mark",
				children: "Check"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 font-display text-2xl font-semibold tracking-tight",
				children: block.prompt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-col gap-2",
				role: "group",
				"aria-label": "Answers",
				children: block.options.map((option, index) => {
					const selected = choice === index;
					const show = choice !== null;
					const isRight = index === block.answer;
					let face = "border-line bg-paper hover:border-ink";
					if (show && isRight) face = "border-ink bg-ink text-mark-ink";
					else if (show && selected) face = "border-line bg-paper text-muted";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: `min-h-11 rounded-xl border px-4 py-3 text-left text-sm leading-relaxed ${face}`,
						onClick: () => setPicked(index),
						"aria-pressed": selected,
						children: [
							show && isRight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-xs font-semibold uppercase tracking-widest",
								children: selected ? "Correct" : "Right answer"
							}) : null,
							show && selected && !isRight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-xs font-semibold uppercase tracking-widest",
								children: "Not this one"
							}) : null,
							option
						]
					}, option);
				})
			}),
			choice !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm leading-relaxed text-ink",
				role: "status",
				children: [
					correct ? "Correct. " : "Not quite. The filled answer is the right one. ",
					correct && streak >= 2 ? `${streak} in a row. ` : "",
					block.explain
				]
			}) : null,
			already && choice === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "You already passed this check. Pick again if you want the note."
			}) : null
		]
	});
}
function LessonPage() {
	const { courseId, lessonId } = Route.useParams();
	const found = findLesson(courseId, lessonId);
	if (!found) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display text-4xl font-semibold",
		children: "That lesson is not on the list."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "mt-4 inline-flex min-h-11 items-center text-sm font-medium text-mark",
		children: "Back to the catalog"
	})] });
	const { course, lesson, index } = found;
	const { prev, next } = neighbors(courseId, lessonId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto flex max-w-2xl flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/course/$courseId",
					params: { courseId: course.id },
					className: "inline-flex min-h-11 items-center text-sm text-muted",
					children: [
						course.num,
						" ",
						course.title
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-semibold uppercase tracking-widest text-mark",
					children: [
						"Lesson ",
						index + 1,
						" of ",
						course.lessons.length
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl",
					children: lesson.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted",
					children: [lesson.minutes, " min read"]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blocks, {
				blocks: lesson.blocks,
				courseId: course.id,
				lessonId: lesson.id
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between",
				children: [prev ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/lesson/$courseId/$lessonId",
					params: {
						courseId: prev.course.id,
						lessonId: prev.lesson.id
					},
					className: "inline-flex min-h-11 items-center text-sm font-medium text-ink",
					children: ["Previous: ", prev.lesson.title]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/lesson/$courseId/$lessonId",
					params: {
						courseId: next.course.id,
						lessonId: next.lesson.id
					},
					className: "inline-flex min-h-11 items-center justify-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink",
					children: ["Next: ", next.lesson.title]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/lab",
					className: "inline-flex min-h-11 items-center justify-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink",
					children: "Take it to the lab"
				})]
			})
		]
	});
}
//#endregion
export { LessonPage as component };
