import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Copy, r as Check } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lab-B8ppArbH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var GOAL = /\b(summarize|summarise|compare|draft|write|explain|find|list|review|rewrite|plan|debug|design|build|research|outline|translate|critique|analyze|analyse|check|calculate|extract|decide)\b/i;
var CONTEXT = /\b(context|below|attached|for a|for my|audience|reader|beginner|landlord|boss|team)\b/i;
var CONSTRAINT = /\b(under|no more than|at most|words|don't|do not|avoid|without|plain|blunt|firm|only|limit|never)\b|\d+\s*(words|bullets|sentences)/i;
var FORMAT = /\b(bullet|bullets|table|steps|json|markdown|paragraph|numbered|subject line|headline|one sentence|sections|format)\b/i;
var VERIFY = /\b(source|sources|cite|citation|uncertain|unsure|flag|verify|primary|as of|don't guess|do not guess|least sure)\b/i;
function scorePrompt(text) {
	const t = text.trim();
	return [
		{
			id: "goal",
			label: "A job, with a verb",
			hint: "Start with summarize, draft, critique, compare, list, plan…",
			hit: GOAL.test(t)
		},
		{
			id: "context",
			label: "The facts Grok cannot see",
			hint: "Name the reader, or paste the source under a line that says what it is.",
			hit: CONTEXT.test(t) || t.length > 220
		},
		{
			id: "constraint",
			label: "A limit",
			hint: "Length, tone, or what to leave out. “Under 120 words. No hype.”",
			hit: CONSTRAINT.test(t)
		},
		{
			id: "format",
			label: "A format",
			hint: "Bullets, a table, a subject line plus body, or three options then a pick.",
			hit: FORMAT.test(t)
		},
		{
			id: "verify",
			label: "A check, when facts matter",
			hint: "Ask it to cite, date, or flag anything it is not sure about.",
			hit: VERIFY.test(t)
		}
	];
}
function scoreCount(hits) {
	return hits.filter((h) => h.hit).length;
}
function tighten(text) {
	return `${text.trim() || "Say the job in one sentence, with a verb."}

Context: who this is for, and the facts Grok should use. Paste the source here if there is one.
Constraints: plain language, no hype, under 150 words. Do not invent facts that are not in the source.
Format: short paragraphs, then three bullets labeled Next.
If any claim depends on current facts, search, cite the source with a date, and flag anything you cannot confirm.`;
}
var labSeeds = [
	{
		label: "Too thin",
		text: "help me write an email"
	},
	{
		label: "Half there",
		text: "Summarize the notes below for my boss. Keep it short."
	},
	{
		label: "A full message",
		text: `Rewrite the note below as an email to my landlord.

Context: the kitchen ceiling has been dripping since March 2. I need a repair before Friday.
Constraints: plain and firm, under 120 words, no threats, no new complaints.
Format: subject line, then the body.
If any date is unclear from the note, flag it instead of guessing.

Note: kitchen ceiling dripping, bucket on the counter, I already called once last week.`
	}
];
function LabPage() {
	const [text, setText] = (0, import_react.useState)(labSeeds[1].text);
	const [copied, setCopied] = (0, import_react.useState)(null);
	const hits = (0, import_react.useMemo)(() => scorePrompt(text), [text]);
	const score = scoreCount(hits);
	const shaped = (0, import_react.useMemo)(() => tighten(text), [text]);
	async function copy(value, which) {
		try {
			await navigator.clipboard.writeText(value);
			setCopied(which);
			window.setTimeout(() => setCopied(null), 1600);
		} catch {
			setCopied(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-widest text-mark",
						children: "Lab"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl",
						children: "Check your message."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-lg leading-relaxed text-muted",
						children: "Five things a clear message has: a job, the facts, a limit, a format, and a check when the facts matter. Nothing here is sent to Grok. Copy it when it is ready."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: labSeeds.map((seed) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 text-sm font-medium text-ink",
					onClick: () => setText(seed.text),
					children: seed.label
				}, seed.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "brief",
							className: "text-sm font-medium",
							children: "Your message"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "brief",
							value: text,
							onChange: (e) => setText(e.target.value),
							rows: 12,
							className: "min-h-64 w-full resize-y rounded-card border border-line bg-card px-4 py-3 text-base leading-relaxed text-ink outline-none",
							placeholder: "Draft the email to my landlord…"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-ink",
							onClick: () => copy(text, "brief"),
							children: [copied === "brief" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "h-4 w-4",
								"aria-hidden": true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
								className: "h-4 w-4",
								"aria-hidden": true
							}), copied === "brief" ? "Copied" : "Copy this message"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-card border border-ink bg-card px-4 py-4 sm:px-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-semibold",
							children: "Score"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-3xl font-semibold text-mark",
							children: [score, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-lg text-muted",
								children: "/5"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 flex flex-col",
						children: hits.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-t border-line py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-start gap-3 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center border ${hit.hit ? "border-ink bg-ink text-mark-ink" : "border-line text-transparent"}`,
									"aria-hidden": true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hit.label })]
							}), hit.hit ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 pl-8 text-sm leading-relaxed text-muted",
								children: hit.hint
							})]
						}, hit.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-card border border-line bg-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold",
						children: "Steal this shape"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "inline-flex min-h-11 items-center gap-2 text-sm font-medium",
						onClick: () => copy(shaped, "shape"),
						children: [copied === "shape" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							className: "h-4 w-4",
							"aria-hidden": true
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
							className: "h-4 w-4",
							"aria-hidden": true
						}), copied === "shape" ? "Copied" : "Copy the shape"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "overflow-x-auto whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed text-ink",
					children: shaped
				})]
			})
		]
	});
}
//#endregion
export { LabPage as component };
