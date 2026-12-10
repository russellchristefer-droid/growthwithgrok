import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/columns-C8CAz73L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ThreeColumns({ pros, cons, middle, prosLabel = "Pros", consLabel = "Cons" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 md:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
				kicker: prosLabel,
				body: pros,
				tone: "side",
				order: "md:order-1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
				kicker: "Middle option",
				body: middle,
				tone: "middle",
				order: "order-first md:order-2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Column, {
				kicker: consLabel,
				body: cons,
				tone: "side",
				order: "md:order-3"
			})
		]
	});
}
var ways = [
	{
		id: "leave",
		label: "Ask about leaving",
		ask: "Should I leave the stable job?",
		line: "Question: should I leave a stable job for one that fits my hours, if rent holds for six months? Pros of leaving, cons of leaving, then a middle option I can undo. A reason that vanishes when I ask about staying is a speech.",
		pros: "The hours fit a life you have been postponing. Six months of rent is enough time to learn whether the fit is real.",
		cons: "The pay cut is hard to undo. One slow season, or the person who shares the rent, can turn a values choice into a money emergency.",
		middle: "A 30-day trial you can reverse. Keep the old job open if you can. On day 30, look at the rent. Switch only if the money still covers the people who share it.",
		note: "This is one direction. The pros are reasons to go."
	},
	{
		id: "stay",
		label: "Ask about staying",
		ask: "Should I stay?",
		line: "Question: should I stay in the stable job instead of taking the smaller one? Pros of staying, cons of staying, then a middle option I can undo. Use the same middle you would use if I asked about leaving.",
		pros: "The pay is already covering the rent. Staying keeps the hard-to-undo part from happening while you test whether the hours even matter.",
		cons: "The hours keep postponing the life you said you wanted. If you never try a month of the other schedule, you will not know whether the fit was real.",
		middle: "The same 30-day trial, asked from this side. Do not quit. Borrow the new hours for 30 days if the old job allows it. On day 30, the rent decides, not the mood.",
		note: "Same choice, asked the other way. The pros and cons traded places. The middle did not. A reason that only survives one direction was a speech."
	},
	{
		id: "middle",
		label: "Ask for the middle",
		ask: "What can I try without picking a side?",
		line: "I asked about leaving and about staying. Now give only the middle. One move I can undo in 30 days, what I will not do, the date I look again, and the fact that would push me either way. Do not pick a side.",
		pros: "What still stands if you leave: the hours might fit a life you have been postponing. That only matters if a short trial can show it.",
		cons: "What still stands if you stay: the pay is already covering the rent. A middle that quietly quits the job is not a middle. It is leaving, written softly.",
		middle: "Thirty days of the new hours, old job still open if you can keep it. You do not resign. You do not pretend the pay cut is harmless. On day 30 the rent decides, not the mood.",
		note: "This is the middle ground. It is not a softer version of either side. If the move quietly picks one, ask again."
	}
];
function ViceVersa() {
	const [way, setWay] = (0, import_react.useState)("leave");
	const side = ways.find((item) => item.id === way) ?? ways[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				role: "group",
				"aria-label": "Which way to ask",
				children: ways.map((item) => {
					const on = item.id === side.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": on,
						onClick: () => setWay(item.id),
						className: `min-h-11 rounded-full border px-4 text-sm font-medium ${on ? "border-ink bg-ink text-mark-ink" : "border-line bg-card text-ink"}`,
						children: item.label
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl font-semibold tracking-tight",
				children: side.ask
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreeColumns, {
				pros: side.pros,
				cons: side.cons,
				middle: side.middle,
				prosLabel: side.id === "middle" ? "Still true if you leave" : "Pros",
				consLabel: side.id === "middle" ? "Still true if you stay" : "Cons"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-ink",
				role: "status",
				children: side.note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "rounded-card border border-line bg-card px-4 py-4 text-sm leading-relaxed text-ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: "The line to paste. "
				}), side.line]
			})
		]
	});
}
function Column({ kicker, body, tone, order }) {
	const face = tone === "middle" ? "border-ink bg-card" : "border-line bg-paper";
	const label = tone === "middle" ? "text-mark" : "text-muted";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `rounded-card border px-4 py-4 ${face} ${order}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: `text-xs font-semibold uppercase tracking-widest ${label}`,
			children: kicker
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm leading-relaxed text-ink",
			children: body
		})]
	});
}
//#endregion
export { ViceVersa as n, ThreeColumns as t };
