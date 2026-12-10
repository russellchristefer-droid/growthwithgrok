import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as ArrowRight, n as Copy, r as Check } from "../_libs/lucide-react.mjs";
import { a as useProgress, f as tracks, i as rankAt, o as courseProgress, s as courses } from "./router-BPQ7t_oe.mjs";
import { n as ViceVersa } from "./columns-C8CAz73L.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CeDruBLW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var parts = [
	{
		id: "job",
		label: "Question",
		ask: "Which question would you send?",
		options: [{
			id: "topic",
			text: "What should I do with my life?",
			points: 0,
			why: "That is a speech prompt. The reply can say anything and still sound wise. Nothing was decided."
		}, {
			id: "real",
			text: "Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?",
			points: 1,
			why: "This names the trade, the constraint, and leaves room for no."
		}]
	},
	{
		id: "window",
		label: "Stakes",
		ask: "What has to be in the message besides the facts?",
		options: [{
			id: "ever",
			text: "Just tell me what you would do.",
			points: 0,
			why: "That asks for a personality. It skips the pay you cannot easily get back, and the person who shares the rent."
		}, {
			id: "now",
			text: "Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I choose by the end of this month.",
			points: 1,
			why: "The reply has to land on your life, not on a general essay about careers."
		}]
	},
	{
		id: "ladder",
		label: "Known",
		ask: "Where should it look first?",
		options: [{
			id: "loud",
			text: "Use inspiring stories about people who quit.",
			points: 0,
			why: "A good story is not a measurement. The easiest tale wins."
		}, {
			id: "climb",
			text: "Known: look up job changes, income, and hours from the last 15 years. Order: original study, official page, review, news, posts. If you cannot open it, write missing.",
			points: 1,
			why: "What was measured stays separate from the part no study can settle."
		}]
	},
	{
		id: "attack",
		label: "Against",
		ask: "What should it do with the path you prefer?",
		options: [{
			id: "yes",
			text: "Convince me to leave.",
			points: 0,
			why: "You asked for a mirror. The objection that might save you never shows up."
		}, {
			id: "break",
			text: "Against: the strongest case for staying, and whether a source you can open supports it.",
			points: 1,
			why: "A premium answer can argue with you. Agreement is not one."
		}]
	},
	{
		id: "shape",
		label: "Switch",
		ask: "What should the ending look like?",
		options: [{
			id: "essay",
			text: "Give me a bold plan and sound sure.",
			points: 0,
			why: "A sure voice hides the guess, and a bold plan with no exit is how a hard question gets a reckless answer."
		}, {
			id: "rows",
			text: "Middle: a 30-day trial I can undo. What I will not do. The date I look again. What would make me stay.",
			points: 1,
			why: "You leave with a move you can reverse, and the fact that would change it."
		}]
	}
];
function BriefBuilder() {
	const [step, setStep] = (0, import_react.useState)(0);
	const [furthest, setFurthest] = (0, import_react.useState)(0);
	const [picked, setPicked] = (0, import_react.useState)({});
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [gain, setGain] = (0, import_react.useState)(0);
	const recordBest = useProgress((s) => s.recordBest);
	const part = parts[step];
	const done = step >= parts.length;
	const chosen = parts.map((item) => item.options.find((option) => option.id === picked[item.id]));
	const score = chosen.reduce((sum, line) => sum + (line?.points ?? 0), 0);
	const current = part?.options.find((option) => option.id === picked[part.id]);
	const message = parts.map((item, index) => {
		const line = chosen[index];
		return line ? `${item.label}: ${line.text}` : "";
	}).filter(Boolean).join("\n\n");
	(0, import_react.useEffect)(() => {
		if (!done) return;
		setGain(recordBest("builder", score));
	}, [
		done,
		score,
		recordBest
	]);
	function choose(line) {
		if (!part) return;
		setPicked((currentPicks) => ({
			...currentPicks,
			[part.id]: line.id
		}));
		setCopied(false);
	}
	function go(next) {
		setStep(next);
		setFurthest((n) => Math.max(n, next));
		setCopied(false);
	}
	function restart() {
		setStep(0);
		setFurthest(0);
		setPicked({});
		setCopied(false);
		setGain(0);
	}
	async function copyMessage() {
		try {
			await navigator.clipboard.writeText(message);
			setCopied(true);
		} catch {
			setCopied(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid items-start gap-4 lg:grid-cols-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-4 lg:col-span-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted",
					children: "One patch of ground the whole way: should you leave a stable job for a smaller one that fits your hours, if rent is covered for six months? Each part adds a line. The box is the message those lines make."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					role: "tablist",
					"aria-label": "Parts of the message",
					children: parts.map((item, index) => {
						const open = index <= furthest;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": index === step,
							disabled: !open,
							onClick: () => open && setStep(index),
							className: `min-h-11 rounded-full border px-3 text-sm font-medium disabled:opacity-40 ${index === step ? "border-ink bg-ink text-mark-ink" : "border-line bg-paper text-ink"}`,
							children: [
								index + 1,
								". ",
								item.label
							]
						}, item.id);
					})
				}),
				done || !part ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-card border border-ink bg-card px-4 py-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-widest text-mark",
							children: "Your message"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 font-display text-3xl font-semibold tracking-tight",
							children: [score, " of 5 parts hold"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-ink",
							children: score === 5 ? "Every part holds. This is the message to reuse." : "A thin part is still in the message. Open that part and pick the other line."
						}),
						gain > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm font-medium text-mark",
							children: [
								"+",
								gain,
								" points. New best."
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 flex flex-col border-t border-line",
							children: parts.map((item, index) => {
								const holds = chosen[index]?.points === 1;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start justify-between gap-3 border-b border-line py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm leading-relaxed",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-medium",
											children: [item.label, ". "]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted",
											children: holds ? "Holds." : "Thin."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "min-h-11 shrink-0 text-sm font-medium text-mark",
										onClick: () => setStep(index),
										children: "Change"
									})]
								}, item.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-ink",
							children: message
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-mark px-5 text-sm font-medium text-mark-ink",
								onClick: copyMessage,
								children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "h-4 w-4",
									"aria-hidden": true
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
									className: "h-4 w-4",
									"aria-hidden": true
								}), copied ? "Copied" : "Copy this message"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-medium",
								onClick: restart,
								children: "Start over"
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold uppercase tracking-widest text-muted",
							children: [
								"Part ",
								step + 1,
								" of ",
								parts.length
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-3xl font-semibold tracking-tight",
							children: part.ask
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-2",
							children: part.options.map((option) => {
								const on = current?.id === option.id;
								const revealed = Boolean(current);
								const strong = option.points === 1;
								let face = "border-line bg-card text-ink hover:border-ink";
								if (on && strong) face = "border-ink bg-ink text-mark-ink";
								else if (on) face = "border-line bg-paper text-muted";
								else if (revealed && strong) face = "border-ink bg-card text-ink";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": on,
									onClick: () => choose(option),
									className: `rounded-card border px-4 py-4 text-left text-sm leading-relaxed ${face}`,
									children: [revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `mb-2 block text-xs font-semibold uppercase tracking-widest ${on && strong ? "text-mark-ink" : "text-mark"}`,
										children: on && !strong ? "Too thin" : strong ? "This line holds" : "The other line"
									}) : null, option.text]
								}, option.id);
							})
						}),
						current ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm leading-relaxed text-ink",
							role: "status",
							children: [
								current.why,
								" ",
								current.points === 1 ? "It is in the message." : "You can switch before the next part."
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Pick the line you would actually send. Then you will see why."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-medium disabled:opacity-40",
									disabled: step === 0,
									onClick: () => setStep((n) => Math.max(0, n - 1)),
									children: "Back"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "inline-flex min-h-11 items-center rounded-full bg-mark px-5 text-sm font-medium text-mark-ink disabled:opacity-40",
									disabled: !current,
									onClick: () => go(step + 1),
									children: step === parts.length - 1 ? "See the whole message" : "Add the next line"
								}),
								furthest >= parts.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "inline-flex min-h-11 items-center text-sm font-medium",
									onClick: () => setStep(parts.length),
									children: "Back to the whole message"
								}) : null
							]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "flex flex-col gap-3 rounded-card border border-ink bg-card p-4 lg:sticky lg:top-24 lg:col-span-5",
			"aria-live": "polite",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-widest text-mark",
						children: "What would be sent"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-right text-sm tabular-nums text-muted",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-3xl font-semibold text-mark",
								children: chosen.filter(Boolean).length
							}),
							" lines",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-1 block",
								children: [score, " hold"]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "flex flex-col gap-3",
					children: parts.map((item, index) => {
						const line = chosen[index];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-widest text-muted",
							children: item.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 text-sm leading-relaxed ${line ? "text-ink" : "text-muted"}`,
							children: line ? line.text : "Not chosen yet."
						})] }, item.id);
					})
				}),
				message ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium",
					onClick: copyMessage,
					children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
						className: "h-4 w-4",
						"aria-hidden": true
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
						className: "h-4 w-4",
						"aria-hidden": true
					}), copied ? "Copied" : "Copy this message"]
				}) : null
			]
		})]
	});
}
var heights = [
	{
		id: "phd",
		label: "PhD",
		ask: "A question a careful reader could mark wrong",
		body: "Say who it is about, what you are comparing, and which years. A useful answer can be a direction, a size, or “not shown.” Then ask for the record: original study, official page, review, news, posts. A finding and a guess do not share a sentence.",
		instead: "“Use PhD-level knowledge” only changes the voice. Nothing in it can be marked wrong.",
		paste: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Known: look up job changes, income, and hours from the last 15 years. Order: original study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.`
	},
	{
		id: "doctorate",
		label: "Doctorate",
		ask: "A defense you are allowed to lose",
		body: "A doctorate is not a longer essay. Add the stakes: what is hard to undo, who else is affected, and the date you must choose. Then the strongest case for the other path, and the fact that would change the verdict. If the reply cannot lose, it was not defended.",
		instead: "“Write this like a doctorate” asks for longer words. A defense can come back “stay.”",
		paste: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I have to choose by the end of this month.
Known: look up job changes, income, and hours from the last 15 years. Order: original study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.
Against: the strongest case for staying, and whether a source you can open supports it.
What would change the verdict: the fact that would make me stay, or leave.`
	},
	{
		id: "above",
		label: "Above a doctorate",
		ask: "The part no degree can do for you",
		body: "Open one source yourself. If the line does not match the page, the line is wrong. Then do one move you can undo, and come back with what you actually did. A reply that sounds past every degree, and that you did not check, is a performance.",
		instead: "“Give me a God-level answer” is the costume. The height is the page you opened and the step you took.",
		paste: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I have to choose by the end of this month.
Known: look up job changes, income, and hours from the last 15 years. Order: original study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.
Against: the strongest case for staying, and whether a source you can open supports it.
Middle: a 30-day trial I can undo. What I will not do. The date I look again. What would make me switch.
I will open one source before I trust a number. Do not choose for me. I will come back with what I did, and what the plan got wrong.`
	}
];
function Heights() {
	const [id, setId] = (0, import_react.useState)("phd");
	const height = heights.find((item) => item.id === id) ?? heights[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				role: "group",
				"aria-label": "How high the ask goes",
				children: heights.map((item) => {
					const on = item.id === height.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": on,
						onClick: () => setId(item.id),
						className: `min-h-11 rounded-full border px-4 text-sm font-medium ${on ? "border-ink bg-ink text-mark-ink" : "border-line bg-card text-ink"}`,
						children: item.label
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-card border border-ink bg-card px-5 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl font-semibold tracking-tight",
						children: height.ask
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-ink",
						children: height.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						role: "status",
						children: height.instead
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "overflow-x-auto whitespace-pre-wrap rounded-card border border-line bg-paper px-4 py-4 font-sans text-sm leading-relaxed text-ink",
				children: height.paste
			})
		]
	});
}
var steps = [
	{
		n: "01",
		field: "Root",
		height: "PhD",
		title: "A question that can come back no",
		body: "Name the choice, the constraint, and the time you can live with the downside. If the honest answer is “do not,” the reply has to be allowed to say that.",
		line: "Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?",
		skip: "“What should I do with my life?” asks for a speech. Nothing in it can be wrong."
	},
	{
		n: "02",
		field: "Weather",
		height: "Doctorate",
		title: "The stakes",
		body: "Say what is hard to undo, who else is affected, and the date you have to choose. A premium answer is useless if it ignores the part you cannot take back.",
		line: "Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I have to choose by the end of this month.",
		skip: "“Just tell me what you would do” skips the life the choice lands on."
	},
	{
		n: "03",
		field: "Record",
		height: "PhD",
		title: "What is known",
		body: "Ask for what was measured, in order: original study, official page, review, news, then posts. If a page cannot be opened, that line says missing. A finding and a guess do not share a sentence.",
		line: "Known: look up job changes, income, and hours from the last 15 years. If you cannot open it, write missing. Mark each line finding or guess.",
		skip: "“Use inspiring stories” treats a blog like a study."
	},
	{
		n: "04",
		field: "Wind",
		height: "Doctorate",
		title: "The case against you",
		body: "Ask for the strongest reason to take the other path, and whether a real source supports it. A reply that only agrees with you is not a premium answer. It is a mirror.",
		line: "Against: the strongest case for staying, and whether a source you can open supports it.",
		skip: "“Convince me to leave” throws away the objection that might save you."
	},
	{
		n: "05",
		field: "Season",
		height: "Above a doctorate",
		title: "What would change your mind",
		body: "Ask for one move you can reverse, what you will not do, the date you look again, and the fact that would make you switch. Then open one source yourself. Grok can draft this. It cannot live it.",
		line: "Middle: a 30-day trial I can undo. What I will not do. The date I look again. What would make me stay.",
		skip: "A bold plan with no exit is how a hard question gets a reckless answer."
	}
];
function LineSteps() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const step = steps[index];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				role: "tablist",
				"aria-label": "The five lines",
				children: steps.map((item, i) => {
					const on = i === index;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": on,
						onClick: () => setIndex(i),
						className: `min-h-11 rounded-full border px-4 text-sm font-medium ${on ? "border-ink bg-ink text-mark-ink" : "border-line bg-card text-ink"}`,
						children: [
							item.n,
							" ",
							item.field
						]
					}, item.n);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-card border border-ink bg-card px-5 py-5",
				role: "tabpanel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold uppercase tracking-widest text-mark",
						children: [
							step.height,
							" · ",
							step.field
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-2 font-display text-2xl font-semibold tracking-tight",
						children: step.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-ink",
						children: step.body
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm leading-relaxed text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium",
							children: "The line. "
						}), step.line]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-ink",
							children: "If you skip it. "
						}), step.skip]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex min-h-11 items-center text-sm font-medium text-ink disabled:text-muted",
						disabled: index === 0,
						onClick: () => setIndex((n) => n - 1),
						children: "Previous line"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm tabular-nums text-muted",
						children: [
							index + 1,
							" of ",
							steps.length
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "inline-flex min-h-11 items-center text-sm font-medium text-mark disabled:text-muted",
						disabled: index === steps.length - 1,
						onClick: () => setIndex((n) => n + 1),
						children: "Next line"
					})
				]
			})
		]
	});
}
var starter = `Question: [the choice, so the answer can be no].
Stakes: what is hard to undo, who else is affected, and the date you must choose by.

Known: look it up before you write. Trust this order: original study, official page, review, news, posts. If you cannot open it, write missing.
Answer the known part as lines: claim, source, date, what it measured, who it does not cover, finding or guess.
Against: the strongest case for the other path, and whether a real source supports it.
Middle: one move I can undo, what I will not do, the date I look again, and what would make me switch.
I will open one source before I trust a number. Do not choose for me. Do not invent authors, numbers, or quotes. I will come back with what I did.`;
var lessons = [
	{
		id: "height",
		label: "The height",
		lead: "PhD, then a doctorate, then the part you do yourself. One button adds the next lines."
	},
	{
		id: "sides",
		label: "Both ways",
		lead: "Ask it, flip it, then ask for a middle that does not pick a side."
	},
	{
		id: "build",
		label: "Build it",
		lead: "Same job question. Pick a line, read why it holds, then add the next one."
	}
];
function Home() {
	const hydrated = useProgress((s) => s.hydrated);
	const done = useProgress((s) => s.done);
	const points = useProgress((s) => s.points);
	const streak = useProgress((s) => s.streak);
	const reset = useProgress((s) => s.reset);
	const [armed, setArmed] = (0, import_react.useState)(false);
	const [lesson, setLesson] = (0, import_react.useState)("height");
	const finished = hydrated && courses.every((c) => courseProgress(done, c).passed === c.lessons.length);
	const score = hydrated ? points : 0;
	const row = hydrated ? streak : 0;
	const { current, next } = rankAt(score);
	const span = next ? next.at - current.at : 1;
	const into = next ? score - current.at : 1;
	const rankWidth = next ? Math.min(100, Math.round(into / span * 100)) : 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-[0.22em] text-mark",
						children: "Mother nature’s way of asking"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "max-w-4xl font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl",
						children: "Growth with Grok"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-xl font-display text-2xl italic leading-snug text-ink",
						children: "Grown the way the ground grows a tree."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-xl text-base leading-relaxed text-muted",
						children: "One hard question, asked so the answer can be checked. Use it on the job, the move, a treatment, the money, or whether to stay."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-5",
				"aria-labelledby": "lesson",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "lesson",
						className: "sr-only",
						children: "One lesson at a time"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						role: "tablist",
						"aria-label": "Which lesson",
						children: lessons.map((item) => {
							const on = item.id === lesson;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": on,
								onClick: () => setLesson(item.id),
								className: `min-h-11 rounded-full border px-4 text-sm font-medium ${on ? "border-ink bg-ink text-mark-ink" : "border-line bg-card text-ink"}`,
								children: item.label
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-xl text-sm leading-relaxed text-muted",
						children: lessons.find((item) => item.id === lesson)?.lead
					}),
					lesson === "height" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-8",
						role: "tabpanel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heights, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LineSteps, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasteBox, {
								label: "The blank to fill in",
								text: starter
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/lesson/$courseId/$lessonId",
								params: {
									courseId: "inquiry",
									lessonId: "heights"
								},
								className: "inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-mark",
								children: ["Lesson: the three heights", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									className: "h-4 w-4",
									"aria-hidden": true
								})]
							})
						]
					}) : null,
					lesson === "sides" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4",
						role: "tabpanel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ViceVersa, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/lesson/$courseId/$lessonId",
							params: {
								courseId: "talk",
								lessonId: "three"
							},
							className: "inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-mark",
							children: ["Lesson: pros, cons, and a middle option", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								className: "h-4 w-4",
								"aria-hidden": true
							})]
						})]
					}) : null,
					lesson === "build" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4",
						role: "tabpanel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BriefBuilder, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/play",
							className: "inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-mark px-5 text-sm font-medium text-mark-ink",
							children: ["Then practice in a chat", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								className: "h-4 w-4",
								"aria-hidden": true
							})]
						})]
					}) : null
				]
			}),
			finished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card border border-ink bg-card px-5 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-widest text-mark",
						children: "Lessons done"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-3xl font-semibold tracking-tight",
						children: "You can ask this way every time."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-2xl text-base leading-relaxed text-muted",
						children: "For a choice: pros, cons, and a middle option with a date. For the truth: a real question, sources in order, what could be wrong, and one link you opened."
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				"aria-label": "Rank",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-widest text-mark",
							children: "Rank"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-3xl font-semibold tracking-tight",
							children: current.name
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm tabular-nums text-muted",
							children: [score, " points"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-1 bg-line",
						"aria-hidden": true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-mark",
							style: { width: `${rankWidth}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm leading-relaxed text-muted",
						children: [next ? `${next.at - score} points to ${next.name}. A new lesson check is 10. Three in a row adds 2.` : "Canopy. That is the top rank.", row >= 2 ? ` ${row} in a row.` : ""]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-12",
				children: tracks.map((track) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-labelledby": `track-${track.id}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex flex-col gap-1 border-b border-line pb-3 sm:flex-row sm:items-end sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: `track-${track.id}`,
							className: "font-display text-3xl font-semibold tracking-tight",
							children: track.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-sm text-sm text-muted",
							children: track.blurb
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "flex flex-col",
						children: track.courseIds.map((id) => {
							const course = courses.find((c) => c.id === id);
							if (!course) return null;
							const prog = courseProgress(hydrated ? done : [], course);
							const start = course.lessons[0];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "border-b border-line",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/course/$courseId",
									params: { courseId: course.id },
									className: "group flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-3xl font-semibold text-muted group-hover:text-mark",
											children: course.num
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block font-display text-2xl font-semibold tracking-tight",
												children: course.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block text-sm leading-relaxed text-muted",
												children: course.summary
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-muted sm:text-right",
											children: hydrated ? prog.passed === prog.total ? "Cleared" : `${prog.passed}/${prog.total}` : `${course.lessons.length} lessons`
										})
									]
								}), start ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "-mt-2 mb-4 sm:pl-16",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/lesson/$courseId/$lessonId",
										params: {
											courseId: course.id,
											lessonId: start.id
										},
										className: "inline-flex min-h-11 items-center text-sm font-medium text-mark",
										children: prog.passed === prog.total ? "Review" : prog.passed > 0 ? "Continue" : "Open first lesson"
									})
								}) : null]
							}, course.id);
						})
					})]
				}, track.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-md text-sm text-muted",
					children: "Paste the message into Grok. This page does not send it for you."
				}), armed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex min-h-11 items-center text-sm font-medium text-mark",
					onClick: () => {
						reset();
						setArmed(false);
					},
					children: "Confirm reset"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex min-h-11 items-center text-sm text-muted",
					onClick: () => setArmed(true),
					children: "Reset progress"
				})]
			})
		]
	});
}
function PasteBox({ label, text }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-card border border-ink bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 border-b border-line px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "inline-flex min-h-11 items-center gap-2 text-sm font-medium",
				onClick: async () => {
					try {
						await navigator.clipboard.writeText(text);
						setCopied(true);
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
			className: "whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed text-ink",
			children: text
		})]
	});
}
//#endregion
export { Home as component };
