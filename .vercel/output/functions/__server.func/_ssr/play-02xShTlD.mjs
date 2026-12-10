import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useProgress } from "./router-BPQ7t_oe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/play-02xShTlD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var rounds = [
	{
		id: "claim",
		setup: "A post says cramming the night before beats studying a little every day. You want the real answer.",
		moves: [
			{
				id: "lol",
				label: "Just ask",
				you: "is this true lol",
				grok: "Honestly it depends, but a lot of people swear by the all-nighter. Here is a thread you could post.",
				good: false,
				why: "No question, no search. Grok matches the vibe of the post."
			},
			{
				id: "costume",
				label: "Sound smart",
				you: "You are a professor. Give me a PhD-level take. Be impressive.",
				grok: "Certainly. A large set of studies points to a rich and nuanced picture, and experts agree the question rewards careful thought.",
				good: false,
				why: "You asked it to sound smart. You got longer words and still no source."
			},
			{
				id: "real",
				label: "Ask for real",
				you: "Question: for teens, do short daily sessions beat one cram of the same time for remembering vocab? Look up studies first. If you cannot open it, write missing.",
				grok: "I can point at reviews of spaced study: people remember more later than if they cram. Those reviews are not a study of your exact class. I am not using the post as proof.",
				good: true,
				why: "A real question, a place to look first, and permission to say missing."
			}
		]
	},
	{
		id: "blog",
		setup: "Grok agrees with you and links a blog that quotes a study.",
		moves: [
			{
				id: "go",
				label: "Ship it",
				you: "Bet. Write the caption.",
				grok: "Here is a caption with the statistic and no link. It will do numbers.",
				good: false,
				why: "You froze a recap into a claim with your name on it."
			},
			{
				id: "tone",
				label: "Make it sound academic",
				you: "Rewrite it so it sounds more academic.",
				grok: "The existing literature strongly suggests an advantage. A citation can be supplied if needed.",
				good: false,
				why: "A fancier tone is not a source. It just got harder to argue with."
			},
			{
				id: "attack",
				label: "Look, then disagree",
				you: "That is a recap. Find the study or write missing. Then give the strongest source that disagrees.",
				grok: "The blog cites a review I can name and date. The limit: the tests were mostly word lists, not your homework. A disagreeing study would have to show no benefit on a later test. I do not have one I can open.",
				good: true,
				why: "You sent it to a better source and asked what could be wrong."
			}
		]
	},
	{
		id: "plan",
		setup: "You still have to decide how to study this week.",
		moves: [
			{
				id: "hack",
				label: "Give me the hack",
				you: "So what is the hack? Just tell me what to do.",
				grok: "Wake up at 5, no phone, cold shower, then a 4-hour deep work block. Trust the process.",
				good: false,
				why: "A hack skips the evidence and invents a lifestyle."
			},
			{
				id: "should",
				label: "What should I do?",
				you: "What should I do?",
				grok: "You should do what feels sustainable and believe in yourself.",
				good: false,
				why: "No sides, no date, no plan. A poster, not a decision."
			},
			{
				id: "middle",
				label: "Pros, cons, middle",
				you: "Pros, cons, then one plan for 14 days. Daily 25 minutes, or one cram. Say what would change it. Do not pick for me.",
				grok: "Pros of daily: the reviews favor remembering later. Cons: you may skip days and call it failure. Middle option: 25 minutes after school for 14 days, one practice test on day 14. Change it if you open a source that shows no benefit for your kind of test.",
				good: true,
				why: "Pros, cons, a middle option with a date, and the fact that would change it."
			}
		]
	}
];
function PlayPage() {
	const [step, setStep] = (0, import_react.useState)(0);
	const [log, setLog] = (0, import_react.useState)([]);
	const [picked, setPicked] = (0, import_react.useState)(null);
	const [gain, setGain] = (0, import_react.useState)(0);
	const recordBest = useProgress((s) => s.recordBest);
	const done = step >= rounds.length;
	const round = rounds[step];
	const score = log.filter((row) => row.good).length;
	(0, import_react.useEffect)(() => {
		if (!done) return;
		setGain(recordBest("play", score));
	}, [
		done,
		score,
		recordBest
	]);
	function choose(id) {
		if (!round || picked) return;
		const move = round.moves.find((item) => item.id === id);
		if (!move) return;
		setPicked(id);
		setLog((rows) => [...rows, {
			you: move.you,
			grok: move.grok,
			good: move.good
		}]);
	}
	function next() {
		setPicked(null);
		setStep((n) => n + 1);
	}
	function reset() {
		setStep(0);
		setLog([]);
		setPicked(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-2xl flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-widest text-mark",
					children: "Practice"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl",
					children: "Practice the two messages."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-base leading-relaxed text-muted",
					children: ["A post makes a claim about studying. First ask a real question. Then refuse a blog. Then ask for pros, cons, and a middle option. Pick one and read what comes back.", log.length > 0 ? ` ${score} strong so far.` : ""]
				})
			] }),
			done ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card border border-ink bg-card px-4 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-widest text-mark",
						children: "Thread score"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 font-display text-4xl font-semibold tabular-nums",
						children: [score, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-2xl text-muted",
							children: "/3"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-ink",
						children: score === 3 ? "You asked a real question, refused the easy source, and left with a plan. Use those three moves every time." : "The misses ask for a vibe, a smarter tone, or a hack. Run it again and pick the third choice."
					}),
					gain > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm font-medium text-mark",
						children: [
							"+",
							gain,
							" points. New best."
						]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex min-h-11 items-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink",
							onClick: reset,
							children: "Run it again"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/lesson/$courseId/$lessonId",
							params: {
								courseId: "inquiry",
								lessonId: "question"
							},
							className: "inline-flex min-h-11 items-center text-sm font-medium text-ink",
							children: "Read the PhD-level lesson"
						})]
					})
				]
			}) : round ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold uppercase tracking-widest text-muted",
						children: [
							"Move ",
							step + 1,
							" of ",
							rounds.length
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-semibold tracking-tight",
						children: round.setup
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col gap-2",
						children: round.moves.map((move) => {
							const on = picked === move.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: picked !== null,
								onClick: () => choose(move.id),
								className: `min-h-11 rounded-card border px-4 py-3 text-left text-sm font-medium transition-colors disabled:cursor-default ${on ? "border-ink bg-card" : "border-line bg-paper hover:border-ink"}`,
								children: move.label
							}, move.id);
						})
					}),
					picked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rise",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-ink",
							children: round.moves.find((move) => move.id === picked)?.why
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-3 inline-flex min-h-11 items-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink",
							onClick: next,
							children: step === rounds.length - 1 ? "See the score" : "Next move"
						})]
					}) : null
				]
			}) : null,
			log.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col gap-3",
				"aria-live": "polite",
				children: log.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rise flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bubble, {
						who: "You",
						text: row.you,
						strong: false
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bubble, {
						who: "Grok",
						text: row.grok,
						strong: true
					})]
				}, index))
			}) : null
		]
	});
}
function Bubble({ who, text, strong }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-card border px-4 py-3 ${strong ? "border-ink bg-card" : "ml-6 border-line bg-paper sm:ml-10"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `text-xs font-semibold uppercase tracking-widest ${strong ? "text-mark" : "text-muted"}`,
			children: who
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm leading-relaxed text-ink",
			children: text
		})]
	});
}
//#endregion
export { PlayPage as component };
