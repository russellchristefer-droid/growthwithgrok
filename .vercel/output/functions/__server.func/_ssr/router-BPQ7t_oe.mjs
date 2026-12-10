import { i as __toESM } from "../_runtime.mjs";
import { _ as createFileRoute, b as useRouter, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, q as require_react, v as createRootRoute, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BPQ7t_oe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var tracks = [
	{
		id: "method",
		title: "Start here",
		blurb: "Hard questions, grown the slow way. A checkable answer, then the season you look again.",
		courseIds: ["inquiry", "talk"]
	},
	{
		id: "foundations",
		title: "How a reply is built",
		blurb: "What Grok does with your message, so those two asks keep working.",
		courseIds: [
			"turn",
			"four",
			"steer"
		]
	},
	{
		id: "judgment",
		title: "Check the answer",
		blurb: "How to spot a shaky answer, and the other tools you can use.",
		courseIds: ["truth", "desk"]
	}
];
var courses = [
	{
		id: "turn",
		num: "03",
		title: "The turn",
		summary: "What Grok does with a message between send and the reply.",
		outcomes: [
			"Treat each message as a brief, not a search box.",
			"Know what is already in the thread, and what is not.",
			"Read a fluent answer as a draft."
		],
		lessons: [
			{
				id: "message",
				title: "A message is a brief",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "A chat with Grok is not a search box and not a form. You are briefing someone who can read, search, write, and use tools, and who will guess at anything you leave blank."
					},
					{
						type: "p",
						text: "The message you send is the assignment for that turn. If the goal is buried under mood, the goal loses. One job per message. If you need a plan, a draft, and a critique, say that as three steps, or do them one at a time."
					},
					{
						type: "note",
						title: "The habit",
						text: "Before you send, you should be able to point at the sentence that says what “done” looks like."
					},
					{
						type: "h",
						text: "The thread is memory, not a filing cabinet"
					},
					{
						type: "p",
						text: "Later messages can say “shorter” or “use the second option,” because earlier turns are still in view. A very long thread gets fuzzy. Facts that matter belong in the message that needs them, not three screens up."
					},
					{
						type: "check",
						prompt: "You want a reply you can paste into a team chat. What should the first message do?",
						options: [
							"Open with “be creative” and see what comes back.",
							"Name the job, who it is for, and what done looks like.",
							"Ask Grok to invent the goal so you can react."
						],
						answer: 1,
						explain: "A model will invent a goal if you do not give one. That invention is the usual reason an answer feels fine, and still wrong."
					}
				]
			},
			{
				id: "room",
				title: "What is already in the room",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "Before your words, Grok already has standing instructions: be useful, be direct, follow the rules, use tools when they help. You do not need to restate that, and you do not need to threaten or flatter to get a normal answer."
					},
					{
						type: "p",
						text: "You can add your own standing preferences. “Short answers. No emoji. I am building a browser game.” Say “remember this” when you want it kept. Do not assume a preference stuck just because you said it once, deep in a long chat."
					},
					{
						type: "h",
						text: "Tools are how Grok leaves the chat"
					},
					{
						type: "list",
						items: [
							"The thread knows what you typed here, not files you never attached.",
							"Search knows the public web and X, when you ask it to look.",
							"Connectors know the accounts you approve, and only those.",
							"Imagine makes images and video from a shot description.",
							"Build can hand you a running app when you describe what a person should be able to do."
						]
					},
					{
						type: "p",
						text: "If the job needs one of those, say so. “Look this up” is a different assignment from “answer from what you already know.”"
					},
					{
						type: "check",
						prompt: "You say “put the meeting on my calendar.” Nothing is connected. What should happen?",
						options: [
							"The calendar changes, because you are signed in.",
							"Grok asks you to connect the calendar, or says it cannot.",
							"The meeting is added from the tone of the sentence."
						],
						answer: 1,
						explain: "Connected apps only work after you approve them. A confident sentence is not access."
					}
				]
			},
			{
				id: "vary",
				title: "Same words, a different reply",
				minutes: 3,
				blocks: [
					{
						type: "p",
						text: "Models are probabilistic. A tight brief comes back stable. A vague one wanders, and running it again will wander somewhere else. That is not mood. It is how the reply is produced."
					},
					{
						type: "p",
						text: "“Be confident” does not make a fact true. Tone and accuracy are separate knobs. If you need the shaky parts visible, ask for them out loud."
					},
					{
						type: "note",
						title: "Draft, not verdict",
						text: "The first reply is a draft you can steer. Correct the fact in the next message. Do not restart from zero unless the thread itself is the problem."
					},
					{
						type: "check",
						prompt: "The reply is polished and specific. You have not checked it. What is it?",
						options: [
							"Safe to forward, because it sounds sure.",
							"A draft. Specific is not the same as sourced.",
							"Wrong by default. Ignore the details."
						],
						answer: 1,
						explain: "Fluency is cheap. A precise-sounding answer can still be invented. Treat it as a draft until the parts that matter are checked."
					}
				]
			}
		]
	},
	{
		id: "four",
		num: "04",
		title: "Four lines",
		summary: "Goal, context, constraints, format. Most weak prompts are missing two.",
		outcomes: [
			"Open with a verb and a finished shape.",
			"Hand over facts Grok cannot see.",
			"Fence length, tone, and what not to invent."
		],
		lessons: [
			{
				id: "job",
				title: "Say the job",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "Start with a verb: summarize, compare, draft, critique, list, plan, explain, rewrite, find. Then the object. Then why, if why changes the answer. “So I can decide tonight” is different from “so a beginner can follow it.”"
					},
					{
						type: "compare",
						weak: "thoughts on my idea?",
						strong: "Critique this game loop for a solo developer shipping a browser demo. Name the one mechanic that will confuse a first-time player, and one change that would fix it. Be blunt.",
						why: "The tight version has a verb, a reader, a count, and permission to be blunt. The loose one asks for a vibe."
					},
					{
						type: "p",
						text: "A costume does less than a job. “You are the world’s best marketer” does not say what to produce. Skip the crown. Say the work."
					},
					{
						type: "check",
						prompt: "Which opening is a job?",
						options: [
							"Hey, can you help me with something?",
							"Rewrite this patch note for players who skip patch notes. 80 words.",
							"You are the world’s best marketer."
						],
						answer: 1,
						explain: "A verb, a reader, and a length. The other two have not assigned anything yet."
					}
				]
			},
			{
				id: "context",
				title: "Hand over what it cannot see",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "Grok does not see your screen, your repo, or last week’s chat in a new thread unless you bring it. “Make it better,” with no “it,” is a request to invent."
					},
					{
						type: "p",
						text: "Paste the source, attach the file, or name the constraint. For a long paste, put a label on the line above it so the instruction and the material do not blur together."
					},
					{
						type: "copy",
						label: "A label you can reuse",
						text: "Below is the email I was sent. Draft a reply. Do not answer points they did not raise. Do not invent commitments.\n\nEmail:\n[paste]"
					},
					{
						type: "check",
						prompt: "You want feedback on a paragraph. Best move?",
						options: [
							"Say “the paragraph” and hope this thread still has it.",
							"Paste the paragraph under a line that says what to do with it.",
							"Describe the paragraph in adjectives."
						],
						answer: 1,
						explain: "The source belongs in the turn that uses it. Adjectives are your summary, and the critique will be of the summary."
					}
				]
			},
			{
				id: "shape",
				title: "Fence it, then shape it",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "Constraints are the fence: length, tone, what to leave out, what not to invent. Format is the shape: bullets, a table, a subject line plus a body, three options and then a recommendation."
					},
					{
						type: "compare",
						weak: "Tell me about the new model.",
						strong: "Compare the two model modes I would actually pick for a hard research task versus a quick rewrite. Five bullets. For each, one sentence on when it is the wrong choice. If a limit changed recently, search and date it.",
						why: "“Tell me about” has no edge, so the reply becomes an overview. The tight brief has a comparison, a count, a negative case, and a reason to look things up."
					},
					{
						type: "note",
						title: "When facts matter",
						text: "Add one line: flag anything you cannot confirm, and do not fill the gap with a plausible number."
					},
					{
						type: "check",
						prompt: "You need a decision, not an essay. Which line earns its place?",
						options: [
							"Write a comprehensive overview of everything about this.",
							"Give two options, then one sentence on which you would pick and why. Under 120 words.",
							"Make it pop."
						],
						answer: 1,
						explain: "A count, a recommendation, and a length. “Comprehensive” and “pop” both refuse to say what done is."
					}
				]
			}
		]
	},
	{
		id: "steer",
		num: "05",
		title: "Steering",
		summary: "The second message is where most of the quality shows up.",
		outcomes: [
			"Edit an answer by naming what to keep.",
			"Ask for a voice without a costume.",
			"Start a new thread when the old one is noise."
		],
		lessons: [
			{
				id: "follow",
				title: "Edit the last answer",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "The cheapest improvement is a follow-up that points at the miss. Say what to keep and what to change. “No,” “try again,” and “more detail” will change something. It may not be the something you meant."
					},
					{
						type: "compare",
						weak: "I don’t like it. Again.",
						strong: "Keep the three options. Drop the intro. Make option 2 cheaper to build, and say what I would cut to get there.",
						why: "The second message is an edit note. Keep, drop, change, and the reason. The first message throws the draft away and hopes."
					},
					{
						type: "check",
						prompt: "The draft is too long and too cheerful. Best follow-up?",
						options: [
							"Again.",
							"Half the length. Plain tone. Keep the dates and the ask.",
							"Be better."
						],
						answer: 1,
						explain: "Length, tone, and the parts that are not allowed to move. That is an edit."
					}
				]
			},
			{
				id: "voice",
				title: "Voice is a constraint",
				minutes: 3,
				blocks: [
					{
						type: "p",
						text: "Ask for a voice the way you would brief a writer: plain, short sentences, no hype, no emoji, written for a tired reader. Do not ask Grok to impersonate a real person. Ask for the qualities."
					},
					{
						type: "p",
						text: "A helpful default will sand the sharp part off unless you ask for the sharp part. If you want pushback, say so. “Disagree where this fails, before any praise.”"
					},
					{
						type: "copy",
						label: "A voice line",
						text: "Voice: plain, short sentences, no hype, no emoji. If the plan fails, say where, in one paragraph, before any praise."
					},
					{
						type: "check",
						prompt: "You want honesty, not a cheerleader. What do you add?",
						options: [
							"Tell me this is a great idea.",
							"If the plan fails, say where, in one paragraph, before any praise.",
							"Be nice."
						],
						answer: 1,
						explain: "“Be nice” and “say it is great” both ask for comfort. The middle line asks for the failure first."
					}
				]
			},
			{
				id: "fresh",
				title: "Start fresh on purpose",
				minutes: 3,
				blocks: [
					{
						type: "p",
						text: "Stay in the thread while you are iterating on one artifact. Start a new thread when the job changes, the old thread is full of rejected paths, or you notice a stale assumption being reused."
					},
					{
						type: "p",
						text: "Carry the decision forward in a few lines at the top of the new chat. “As we discussed” points at a room the new thread cannot see."
					},
					{
						type: "copy",
						label: "Handoff",
						text: "New task. Ignore any earlier topic.\n\nDecided already: the demo is a single screen, paper background, no accounts.\nJob: write the empty-state copy for that screen. 40 words. Plain."
					},
					{
						type: "check",
						prompt: "Thirty messages went into a color palette. Now you need a lesson plan, unrelated. Best move?",
						options: [
							"Stay, so Grok “has context.”",
							"New chat. Paste only the facts the lesson plan needs.",
							"Keep going and hope the palette talk fades."
						],
						answer: 1,
						explain: "Leftover debate is noise. A new thread plus the few facts that matter beats a long memory of rejected colors."
					}
				]
			}
		]
	},
	{
		id: "truth",
		num: "06",
		title: "Truth",
		summary: "Ask it to look, label what is shaky, and push on the confident parts.",
		outcomes: [
			"Tell Grok to search when the fact is current.",
			"Separate confirmed, reported, and inferred.",
			"Refuse a precise number that has no source."
		],
		lessons: [
			{
				id: "look",
				title: "Tell it to look",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "For news, prices, releases, laws, scores, and “what is true this week,” say search, and name the window. “As of today” in your prompt beats a recollection from whenever the model last learned a snapshot."
					},
					{
						type: "p",
						text: "Ask for the source and the date in the answer. Grok can search the web and posts on X. Those are not the same kind of evidence. Say which you want, or ask for both, labeled."
					},
					{
						type: "copy",
						label: "A look-up line",
						text: "Search for the latest official note on this. Cite the page and the date. If you only find posts or recaps, say so, and do not promote them to fact."
					},
					{
						type: "check",
						prompt: "You need this week’s official patch notes for a live game. What do you say?",
						options: [
							"You know this. Just answer.",
							"Search for the latest official patch notes. Cite the page and the date. If you cannot find a primary source, say so.",
							"Don’t search. I want your take."
						],
						answer: 1,
						explain: "A live game’s patch notes move. “Your take” is the wrong tool. A primary source with a date is the assignment."
					}
				]
			},
			{
				id: "labels",
				title: "Three labels",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "When you will repeat an answer to someone else, ask Grok to sort each claim."
					},
					{
						type: "list",
						items: [
							"Confirmed: a primary source you can open.",
							"Reported: a post, a rumor, a recap of a recap.",
							"Inference: Grok connecting dots. Useful, and not a source."
						]
					},
					{
						type: "note",
						title: "People are saying",
						text: "That phrase is reported, not confirmed. Leave it there until a primary source says the thing."
					},
					{
						type: "check",
						prompt: "A reply says “people are saying.” What is that?",
						options: [
							"Confirmed, because it is specific.",
							"Reported, until a primary source says it.",
							"Yours to repeat as your own finding."
						],
						answer: 1,
						explain: "A crowd is not a source. Label it reported, or go find the original."
					}
				]
			},
			{
				id: "push",
				title: "Push back",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "Three follow-ups earn their keep: “What would change this answer?” “What are you least sure about?” “Where could this be wrong?” Use them before you forward anything with a number, a law, a quote, or a price."
					},
					{
						type: "p",
						text: "A hallucination is a confident specific that is not real. A study, a statute, a quote, a version number. Fluency makes it worse, not better. If you will publish the number, ask for the title and the year, then open it yourself."
					},
					{
						type: "list",
						items: [
							"No date on a fact that moves.",
							"A round number with no source.",
							"A quote you cannot find by searching the words.",
							"A price or a law stated as if it cannot change."
						]
					},
					{
						type: "check",
						prompt: "The answer names a precise statistic and no source. What now?",
						options: [
							"Use it. Precision means it is real.",
							"Ask for the source, the date, and what the number measures. Do not publish it yet.",
							"Ask for a more precise number."
						],
						answer: 1,
						explain: "More digits are not more truth. A source, a date, and a definition of the measure. Then you look."
					}
				]
			}
		]
	},
	{
		id: "desk",
		num: "07",
		title: "The rest of the desk",
		summary: "Files, pictures, Imagine, connectors, memory, and building something you can click.",
		outcomes: [
			"Attach the thing and say what to do with it.",
			"Describe a shot, then edit by naming the change.",
			"Brief an app as behavior, not as a stack."
		],
		lessons: [
			{
				id: "show",
				title: "Show the thing",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "Attach the image, PDF, or file, and say the operation: transcribe the table, list what is wrong with this layout, extract the dates. “Thoughts?” makes the model pick an operation for you."
					},
					{
						type: "p",
						text: "For a picture of a broken screen, name the failure in words. “The button overlaps the title on a phone.” Voice is fine when talking is faster. The brief still needs a job. A ramble is still a vague task, just spoken."
					},
					{
						type: "check",
						prompt: "You have a photo of a form that was rejected. Best prompt with the image?",
						options: [
							"Thoughts?",
							"This form was rejected. List the fields that look incomplete or inconsistent, and the one I should fix first.",
							"Make it approved."
						],
						answer: 1,
						explain: "The photo is the source. The sentence is the job: find the gaps, then rank one fix. Approval is not something a caption can grant."
					}
				]
			},
			{
				id: "imagine",
				title: "Describe the shot",
				minutes: 4,
				blocks: [
					{
						type: "p",
						text: "Image and video prompts work better as a shot than as a mood. Subject, setting, light, framing, and what is not in the frame. Edit by naming the change: “same scene, morning light, remove the text.”"
					},
					{
						type: "p",
						text: "Do not ask for a real person’s likeness. Describe a character. If text must appear in the image, keep it short and give the exact words. Long sentences in a picture tend to melt."
					},
					{
						type: "compare",
						weak: "A cool picture of a city, make it cinematic.",
						strong: "Wide shot of an empty two-lane road at the edge of a city, late afternoon, long shadows, no people, no text, no logos. Photographed, not illustrated.",
						why: "“Cool” and “cinematic” are moods the model will fill in at random. The tight prompt is a frame you could point a camera at."
					},
					{
						type: "check",
						prompt: "The picture is right, except the background is night. Best edit?",
						options: [
							"Write a brand new prompt and hope the subject survives.",
							"Same subject and framing. Change the background to overcast daylight. Do not add text.",
							"Make it cooler."
						],
						answer: 1,
						explain: "Name what stays and what changes. A fresh prompt re-rolls the parts you already liked."
					}
				]
			},
			{
				id: "build",
				title: "Memory, connectors, and a thing you can click",
				minutes: 5,
				blocks: [
					{
						type: "h",
						text: "Memory"
					},
					{
						type: "p",
						text: "Memory is for preferences and stable facts. “Remember: short answers, no emoji, I ship browser games.” Correct it when it drifts. Say “forget that” when it is wrong. Do not store secrets there."
					},
					{
						type: "h",
						text: "Connectors"
					},
					{
						type: "p",
						text: "Calendar, mail, drive, GitHub, and the rest show up as a connect card. Approve it for the job in front of you. Then say the outcome and the limit: “Draft replies. Do not send.” Connecting an inbox is not permission to mail people."
					},
					{
						type: "h",
						text: "Building"
					},
					{
						type: "p",
						text: "Describe what a person should be able to do, the feel, and one example interaction. You do not need to name a framework. When the preview is wrong, say the symptom in plain language: “the list is empty after I add one,” “too much empty space on a phone.” That is a better bug report than a theory about the cause."
					},
					{
						type: "copy",
						label: "An app brief",
						text: "A phone-friendly catalog of five short lessons. I can open a lesson, answer one question, and see progress saved on this device. Paper background, black type, one red accent. No accounts."
					},
					{
						type: "check",
						prompt: "You want an app. Which brief is enough to start?",
						options: [
							"Use the best stack and make something cool.",
							"A phone-friendly catalog of five short lessons. I can open a lesson, answer one question, and see progress saved on this device. Paper background, black type, one red accent. No accounts.",
							"Surprise me with a startup."
						],
						answer: 1,
						explain: "Behavior, feel, and a limit. “Best stack” and “surprise me” hand the product decision away."
					}
				]
			}
		]
	},
	{
		id: "talk",
		num: "02",
		title: "Pros, cons, middle",
		summary: "When you need a choice: both sides, then one option you can do, with a date to check it.",
		outcomes: [
			"Stop asking “should I?” when you need both sides and a plan.",
			"Ask Grok to look things up, instead of asking it to sound like an expert.",
			"Use the same message once a week on a real choice."
		],
		lessons: [
			{
				id: "three",
				title: "Pros, cons, and a middle",
				minutes: 5,
				blocks: [
					{
						type: "p",
						text: "“Should I?” gets you one side. Ask for three things instead: the pros, the cons, and a middle option you could actually do."
					},
					{
						type: "p",
						text: "The middle option is not “both sides have a point.” That decides nothing. Say what you will do, what you will not do, and when you will check. If you cannot picture doing it this week, it is not a real option."
					},
					{
						type: "columns",
						pros: "A public writing habit forces a weekly artifact. You learn faster when someone can read the work, and the Grok app can draft, critique, and hold the thread.",
						cons: "Publishing every week rewards speed over judgment. A fluent draft can leave your name on a claim you did not check.",
						middle: "Write in private for four weeks. Publish one piece a month, and only after you have checked the sources. Look at the pace again after the first piece."
					},
					{
						type: "note",
						title: "Ask in this order",
						text: "Pros first, then cons, then the middle option. If you ask for the answer first, the two sides get written to defend it."
					},
					{
						type: "check",
						prompt: "Which middle option is a real one?",
						options: [
							"It depends on your goals and values.",
							"Write a private draft every Friday. Publish once a month, only after the sources are checked. Look again after the first piece.",
							"Try to balance quality and quantity."
						],
						answer: 1,
						explain: "A real middle option is a schedule, a limit, and a date to check. “It depends” and “balance” do not tell you what to do."
					}
				]
			},
			{
				id: "search",
				title: "Make it look things up",
				minutes: 6,
				blocks: [
					{
						type: "p",
						text: "Typing “PhD-level” or “you are a professor” does not make the answer better. It only makes the words fancier. A careful expert looks, names the source, says what it measured, and says what they do not know. Ask for that every time."
					},
					{
						type: "h",
						text: "Put these in the message"
					},
					{
						type: "list",
						items: [
							"The question, small enough that an expert in that subject would know what you mean.",
							"Look it up first. Start with the original study, the official page, or the dataset. Say when something is only a news recap or a post.",
							"For every important fact: who published it, the date, and what they actually measured.",
							"The best reason it might be wrong, not a weak one.",
							"What would make you change the middle option.",
							"If a source cannot be opened, write “missing.” Never invent a citation, a number, or a quote."
						]
					},
					{
						type: "exchange",
						turns: [{
							who: "you",
							text: "Question: does spacing study beat cramming for adults learning a work skill? Look up the original studies. Pros, cons, then a middle option I can do for 30 days. Date each source. If you cannot open it, say missing."
						}, {
							who: "grok",
							text: "Pros: reviews find that spacing study beats cramming for remembering words later. Cons: the gap is smaller on a test you take right away, and most studies are not your job. Middle option: 25 minutes a day, five days, one quiz a week that you grade. Change this if a source you can open shows no benefit for your kind of skill. I will not cite a paper I cannot point to."
						}]
					},
					{
						type: "p",
						text: "Open one source. If the date is old and the fact changes over time, send it back: “Look again, this year, and replace anything you cannot date.”"
					},
					{
						type: "check",
						prompt: "You want a serious answer. What actually raises the quality?",
						options: [
							"“You are a world-famous professor. Be extremely detailed.”",
							"Name the subject, ask Grok to look up original sources, and require a date plus “missing” when a source cannot be opened.",
							"“Don’t search. I want your deepest knowledge.”"
						],
						answer: 1,
						explain: "Asking it to sound like a professor does not check a fact. A subject, a search, a date, and permission to say missing do. Skipping the search asks for a memory, not a finding."
					}
				]
			},
			{
				id: "growth",
				title: "Use the same message every week",
				minutes: 5,
				blocks: [
					{
						type: "p",
						text: "You get a PhD-level answer by repeating one careful message on real work, not by collecting clever prompts. Pick one skill or one choice that is actually yours. Stay in the same chat."
					},
					{
						type: "list",
						items: [
							"Monday: say the choice in one sentence.",
							"Ask for pros, cons, and a middle option, and tell Grok to look it up.",
							"Open one source before you trust a number.",
							"Do the middle option that week. Do not ask for a second essay instead.",
							"Friday: “Here is what I did. What did the plan get wrong?”"
						]
					},
					{
						type: "p",
						text: "Say the limit when the work touches other people. “Draft the note. Do not send it.” “Compare the offers. Do not tell me which life to pick.” Grok can lay out the choice. You still make it."
					},
					{
						type: "copy",
						label: "Paste this every week",
						text: `Choice: [one real choice, in a sentence]. Subject: [what a careful expert would call this].

Give me three parts, in this order:
1. Pros. The strongest case for. Tie any fact to a source.
2. Cons. The strongest case against, including the cost I am likely to skip.
3. Middle option. One thing I can do in the next 30 days. Say what I will do, what I will not do, and the date I will check. Not “it depends.”

Look it up before you argue. Start with the original study or official page. For each important fact: who published it, the date, and what was measured. Say when you are guessing. If you cannot open a source, write “missing.” Do not invent papers, numbers, or quotes.

End with one line: what would make me change the middle option.`
					},
					{
						type: "note",
						title: "Stay in the chat",
						text: "Paste that into Grok, fill in the brackets, and stay in the same chat all week. A new chat is for a new choice, not for hiding from the follow-up."
					},
					{
						type: "check",
						prompt: "It is Friday. The plan was “practice 25 minutes a day.” You did three days. What do you send?",
						options: [
							"Write me a new guide to the whole subject.",
							"Here is what I did: three days, not five. What did the plan get wrong, and what should next week change? One paragraph.",
							"Tell me I am on track."
						],
						answer: 1,
						explain: "You learn from the correction after you acted. A new overview skips what you just did. Praise does not change the plan."
					}
				]
			}
		]
	},
	{
		id: "inquiry",
		num: "01",
		title: "Hard questions",
		summary: "A PhD question, a doctorate defense, then the part no degree can do: you open one source and you come back.",
		outcomes: [
			"Tell a PhD ask from a costume that only says “PhD-level.”",
			"Add the defense: stakes, the case against you, and what would change the verdict.",
			"Go past a doctorate by opening one source and doing the step you can undo."
		],
		lessons: [
			{
				id: "heights",
				title: "PhD, a doctorate, and past that",
				minutes: 6,
				blocks: [
					{
						type: "p",
						text: "There are three heights. None of them is a costume. “Be PhD-level,” “write a doctorate,” and “give me a God-level answer” only change the voice. The height is what the message forces the reply to survive."
					},
					{
						type: "h",
						text: "PhD"
					},
					{
						type: "p",
						text: "A question a careful reader could mark wrong. Who it is about, what you are comparing, which years, and permission to come back “not shown.” Then the record, in order: original study, official page, review, news, posts. A finding and a guess do not share a sentence."
					},
					{
						type: "h",
						text: "Doctorate"
					},
					{
						type: "p",
						text: "A defense you are allowed to lose. Add the stakes: what is hard to undo, who else is affected, and the date you must choose. Add the strongest case for the other path. End with the fact that would change the verdict. If the reply cannot come back “no,” it was not a doctorate. It was an essay with a gown on."
					},
					{
						type: "h",
						text: "Above a doctorate"
					},
					{
						type: "p",
						text: "No title does this part. Open one source yourself. If the line does not match the page, the line is wrong. Do one move you can undo. Come back with what you actually did and what the plan got wrong. A reply that sounds past every degree, and that you did not check, is a performance."
					},
					{
						type: "compare",
						weak: "Give me a God-level PhD doctorate answer, above any human expert. Be certain.",
						strong: "Question: should I leave a stable job for a smaller one that fits my hours, if rent holds for six months? Stakes: the pay cut is hard to undo, and someone shares the rent. I choose this month. Known: look up job changes, income, and hours for the last 15 years. If you cannot open it, write missing. Against: the strongest case for staying. Middle: a 30-day trial I can undo, and the fact that would make me switch. I will open one source. Do not choose for me.",
						why: "The first asks for a rank. The second can be graded, defended, and checked. That is the height."
					},
					{
						type: "check",
						prompt: "Which reply is actually above a doctorate?",
						options: [
							"It uses long words and says the answer is beyond any degree.",
							"You opened one source, the line matched the page, and you started the 30-day step you can undo.",
							"It told you it was written at a God-level."
						],
						answer: 1,
						explain: "A title in the prompt is not a height. The height is the page you opened and the step you took."
					}
				]
			},
			{
				id: "question",
				title: "Ask a question with a real answer",
				minutes: 5,
				blocks: [
					{
						type: "p",
						text: "A PhD-level answer is not a smarter tone. “You are a professor” and “use PhD-level knowledge” only change the words. Ask for a question that could come back no, sources you can open, the best reason it might be wrong, and a clear limit on what the evidence does not show."
					},
					{
						type: "p",
						text: "“Tell me about sleep” is a topic. You get an essay. A real question says what would count as an answer, including an answer you do not like. If it cannot be wrong, Grok can only sound sure."
					},
					{
						type: "list",
						items: [
							"What are you comparing, or what change are you asking about.",
							"Who it is about.",
							"Which years. Facts that change need a date.",
							"What a useful answer looks like: a direction, a size, or “not shown.”"
						]
					},
					{
						type: "compare",
						weak: "Research productivity for me. Use PhD-level knowledge.",
						strong: "Question: for people who write for work, do short daily sessions produce more finished pages in a month than one weekly block of the same total time? Years: the last 15. I need the direction of the evidence, how strong it is, and where it does not apply to working alone. Look it up. If the studies are not there, say so.",
						why: "“PhD-level” only asks for a performance. The second message is a question that could come back no. It says who, what you are comparing, which years, and what to do if the studies are thin."
					},
					{
						type: "note",
						title: "Do not ask it to play a rank",
						text: "Do not open with “you are a professor.” Ask it to look, name the source, date it, say the limit, and try to prove the claim wrong."
					},
					{
						type: "check",
						prompt: "Which message can Grok actually research?",
						options: [
							"Teach me everything important about focus.",
							"Do short daily sessions beat one weekly block for finished pages, in adults, over about a month? Look up the last 15 years. If the studies are not there, say not shown.",
							"Give me PhD-level thoughts on focus. Be brilliant."
						],
						answer: 1,
						explain: "A comparison, a person, a time span, and permission to come back empty. The other two ask for a performance."
					}
				]
			},
			{
				id: "ladder",
				title: "Where to look, then what could be wrong",
				minutes: 6,
				blocks: [
					{
						type: "p",
						text: "Tell Grok the order before it looks. Otherwise a lively post and a dull official page get the same voice, and the post wins because it is easier to write."
					},
					{
						type: "list",
						items: [
							"First: the study, the dataset, the law, or the page that recorded the thing.",
							"Then: the agency, the journal, or the company that owns the number.",
							"Then: a review of many studies. Useful, and not the same as the studies.",
							"Then: the news. That is a report of a report. Say so.",
							"Last: posts. What people are saying. Never treat a post as the finding."
						]
					},
					{
						type: "p",
						text: "Then do the step people skip. After the first answer, ask what could be wrong. Do not stay loyal to the first result that fits."
					},
					{
						type: "exchange",
						turns: [
							{
								who: "you",
								text: "Look up whether spacing study beats cramming for adults learning a work skill. Prefer reviews and original studies over posts. For the best source: who published it, the year, and what was measured. If you cannot open it, write missing."
							},
							{
								who: "grok",
								text: "Best source I can point at: a review that finds spacing beats cramming for remembering words later. It is not a study of your job. News recaps repeat that review. I am not treating posts as evidence."
							},
							{
								who: "you",
								text: "Now tell me what could be wrong. What is the strongest source that disagrees or limits it, and would that change a 30-day plan?"
							}
						]
					},
					{
						type: "check",
						prompt: "The first reply agrees with you and cites a blog. Best follow-up?",
						options: [
							"Great, write the full guide.",
							"That is a recap. Look again for the original study or the official page. Then give the strongest source that disagrees. If you cannot open either, write missing.",
							"Make the tone more academic."
						],
						answer: 1,
						explain: "Agreement is not proof, and a fancier tone does not find a better source. Send it back for a page you can open, and for the best objection."
					}
				]
			},
			{
				id: "note",
				title: "Ask for a list you can check",
				minutes: 5,
				blocks: [
					{
						type: "p",
						text: "An essay hides which sentence is a finding and which sentence is Grok connecting dots. Ask for a list. One line per claim. You should be able to check a line without rereading the story."
					},
					{
						type: "list",
						items: [
							"The claim, in one sentence.",
							"A source you can open, with the date.",
							"What the source actually measured.",
							"The limit: who it does not cover, or why it might not apply to you.",
							"Say whether it is a finding or a guess."
						]
					},
					{
						type: "p",
						text: "Then do the part Grok cannot do for you. Open one source. If the line does not match the page, the line is wrong, not the page. That one check is how you get this kind of answer every time, instead of collecting essays."
					},
					{
						type: "copy",
						label: "Paste this every time",
						text: `Question: [what you are comparing, in a way that could come back no].
Who: [who this is about].
Years: [which years, or “as of today”].
A useful answer is: the direction, the size if it is known, and “not shown” if the record is thin.

Look it up before you write. Trust sources in this order: the original study or official page, a review of many studies, the news, then posts. Do not treat a lower one as the finding.
For each important claim, one line:
Claim | Source | Date | What it measured | Limit | Finding or guess
If you cannot open the source, write missing. Do not invent authors, titles, or numbers.

Then say what could be wrong: the strongest source that disagrees, and whether it changes the conclusion.
End with the one link I should open before I repeat this.`
					},
					{
						type: "note",
						title: "One question a week",
						text: "Stay in the chat. On Friday, paste what you found when you opened the source. Ask what the list got wrong. A new essay is how you skip the work."
					},
					{
						type: "check",
						prompt: "You got a smooth two-page answer and no list. What do you send back?",
						options: [
							"This is great. Make it longer.",
							"Turn the important claims into lines: claim, source, date, what it measured, limit, finding or guess. Mark missing where you cannot open the source. I will open one.",
							"Add more citations so it looks sourced."
						],
						answer: 1,
						explain: "More citations can be more inventions. A line you can check is the answer. Opening one source is the lesson."
					}
				]
			}
		]
	}
];
function lessonKey(courseId, lessonId) {
	return `${courseId}:${lessonId}`;
}
function getCourse(id) {
	return courses.find((c) => c.id === id);
}
function flatLessons() {
	return courses.flatMap((course) => course.lessons.map((lesson, index) => ({
		course,
		lesson,
		index,
		key: lessonKey(course.id, lesson.id)
	})));
}
function lessonCount() {
	return flatLessons().length;
}
function findLesson(courseId, lessonId) {
	const course = getCourse(courseId);
	if (!course) return null;
	const index = course.lessons.findIndex((l) => l.id === lessonId);
	if (index < 0) return null;
	return {
		course,
		lesson: course.lessons[index],
		index
	};
}
function neighbors(courseId, lessonId) {
	const all = flatLessons();
	const at = all.findIndex((row) => row.course.id === courseId && row.lesson.id === lessonId);
	if (at < 0) return {
		prev: null,
		next: null
	};
	return {
		prev: all[at - 1] ?? null,
		next: all[at + 1] ?? null
	};
}
function courseProgress(done, course) {
	const total = course.lessons.length;
	return {
		passed: course.lessons.filter((l) => done.includes(lessonKey(course.id, l.id))).length,
		total
	};
}
var KEY = "brief-progress-v1";
var ranks = [
	{
		name: "Seed",
		at: 0
	},
	{
		name: "Sprout",
		at: 10
	},
	{
		name: "Sapling",
		at: 45
	},
	{
		name: "Stand",
		at: 90
	},
	{
		name: "Canopy",
		at: 150
	}
];
function rankAt(points) {
	let current = ranks[0];
	for (const rank of ranks) if (points >= rank.at) current = rank;
	const next = ranks.find((rank) => rank.at > points) ?? null;
	return {
		current,
		next
	};
}
var empty = {
	done: [],
	points: 0,
	streak: 0,
	best: 0,
	builderBest: 0,
	playBest: 0
};
function num(value) {
	return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}
function read() {
	if (typeof window === "undefined") return empty;
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return empty;
		const parsed = JSON.parse(raw);
		return {
			done: Array.isArray(parsed.done) ? parsed.done.filter((x) => typeof x === "string") : [],
			points: num(parsed.points),
			streak: num(parsed.streak),
			best: num(parsed.best),
			builderBest: num(parsed.builderBest),
			playBest: num(parsed.playBest)
		};
	} catch {
		return empty;
	}
}
function write(saved) {
	localStorage.setItem(KEY, JSON.stringify(saved));
}
var useProgress = create((set, get) => ({
	...empty,
	hydrated: false,
	hydrate: () => set({
		...read(),
		hydrated: true
	}),
	clearCheck: (id) => {
		const state = get();
		if (state.done.includes(id)) return;
		const streak = state.streak + 1;
		const bonus = streak >= 3 ? 2 : 0;
		const saved = {
			...state,
			done: [...state.done, id],
			points: state.points + 10 + bonus,
			streak,
			best: Math.max(state.best, streak)
		};
		write(saved);
		set(saved);
	},
	miss: () => {
		if (get().streak === 0) return;
		const saved = {
			...get(),
			streak: 0
		};
		write(saved);
		set(saved);
	},
	recordBest: (kind, score) => {
		const state = get();
		const key = kind === "builder" ? "builderBest" : "playBest";
		const previous = state[key];
		if (score <= previous) return 0;
		const each = kind === "builder" ? 4 : 8;
		const gain = (score - previous) * each;
		const saved = {
			...state,
			[key]: score,
			points: state.points + gain
		};
		write(saved);
		set(saved);
		return gain;
	},
	reset: () => {
		write(empty);
		set({ ...empty });
	}
}));
function AppShell({ children }) {
	const hydrate = useProgress((s) => s.hydrate);
	const hydrated = useProgress((s) => s.hydrated);
	const done = useProgress((s) => s.done);
	const points = useProgress((s) => s.points);
	const streak = useProgress((s) => s.streak);
	const total = lessonCount();
	const passed = hydrated ? done.length : 0;
	const score = hydrated ? points : 0;
	const row = hydrated ? streak : 0;
	const width = total === 0 ? 0 : Math.round(passed / total * 100);
	const rank = rankAt(score).current.name;
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-ink text-mark-ink",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex min-h-11 items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprig, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-lg font-semibold tracking-tight sm:text-xl",
								children: "Growth with Grok"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									className: "inline-flex min-h-11 items-center px-3 text-sm font-medium text-mark-soft",
									activeOptions: { exact: true },
									activeProps: { className: "inline-flex min-h-11 items-center px-3 text-sm font-medium text-mark-ink" },
									children: "Learn"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/play",
									className: "inline-flex min-h-11 items-center px-3 text-sm font-medium text-mark-soft",
									activeOptions: { exact: true },
									activeProps: { className: "inline-flex min-h-11 items-center px-3 text-sm font-medium text-mark-ink" },
									children: "Practice"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/lab",
									className: "inline-flex min-h-11 items-center px-3 text-sm font-medium text-mark-soft",
									activeOptions: { exact: true },
									activeProps: { className: "inline-flex min-h-11 items-center px-3 text-sm font-medium text-mark-ink" },
									children: "Lab"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "hidden h-1 w-16 bg-mark-soft/30 sm:block",
								"aria-hidden": true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-mark-soft",
									style: { width: `${width}%` }
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm tabular-nums text-mark-soft",
								"aria-live": "polite",
								"aria-label": `${passed} of ${total} lessons. ${score} points. Rank ${rank}.`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-mark-ink",
										children: rank
									}),
									" ",
									score,
									row >= 2 ? ` · ${row}` : ""
								]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "mx-auto max-w-6xl px-4 pb-10 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-3xl text-xs leading-relaxed text-muted",
					children: "© 2026 Growth with Grok. The lesson text on this site is original to this guide."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-3xl text-xs leading-relaxed text-muted",
					children: "Grok is a trademark of SpaceXSI. U.S. filings for the name have also listed X.AI LLC. The name is used here only to identify that service. Growth with Grok is not made, sponsored, or endorsed by SpaceXSI. Their logo is not shown: their brand rules require the logo exactly as they supply it, and they do not allow it to be combined with another name."
				})]
			})
		]
	});
}
function Sprig() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "h-7 w-7",
		viewBox: "0 0 64 64",
		"aria-hidden": true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: "64",
			height: "64",
			rx: "16",
			fill: "#E7F4F4"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
			fill: "#163038",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "30",
					y: "30",
					width: "4",
					height: "20",
					rx: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "22.5",
					cy: "27",
					rx: "9",
					ry: "13.5",
					transform: "rotate(-36 22.5 27)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "41.5",
					cy: "25.5",
					rx: "7.2",
					ry: "11",
					transform: "rotate(32 41.5 25.5)"
				})
			]
		})]
	});
}
var styles_default = "/assets/styles-CncnTG2P.css";
var APP_NAME = "Growth with Grok";
var Route$5 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Growth with Grok teaches a living ask for a hard question: roots, weather, what was measured, the wind against you, and the season you look again."
			},
			{
				name: "theme-color",
				content: "#163038"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,560;0,9..144,640;1,9..144,560&family=Outfit:wght@400;500;600&display=swap"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$4 = () => import("./routes-CeDruBLW.mjs");
var Route$4 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./lab-B8ppArbH.mjs");
var Route$3 = createFileRoute("/lab")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./play-02xShTlD.mjs");
var Route$2 = createFileRoute("/play")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./course._courseId-DYpFOjtA.mjs");
var Route$1 = createFileRoute("/course/$courseId")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./lesson._courseId._lessonId-CYfVWhFw.mjs");
var Route = createFileRoute("/lesson/$courseId/$lessonId")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$4.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$5
	}),
	LabRoute: Route$3.update({
		id: "/lab",
		path: "/lab",
		getParentRoute: () => Route$5
	}),
	PlayRoute: Route$2.update({
		id: "/play",
		path: "/play",
		getParentRoute: () => Route$5
	}),
	CourseCourseIdRoute: Route$1.update({
		id: "/course/$courseId",
		path: "/course/$courseId",
		getParentRoute: () => Route$5
	}),
	LessonCourseIdLessonIdRoute: Route.update({
		id: "/lesson/$courseId/$lessonId",
		path: "/lesson/$courseId/$lessonId",
		getParentRoute: () => Route$5
	})
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { useProgress as a, findLesson as c, neighbors as d, tracks as f, rankAt as i, getCourse as l, Route as n, courseProgress as o, Route$1 as r, courses as s, router_exports as t, lessonKey as u };
