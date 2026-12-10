export type RubricHit = {
  id: string;
  group: "PhD" | "Doctorate" | "Above" | "Both ways";
  label: string;
  hint: string;
  add: string;
  hit: boolean;
};

type Rule = Omit<RubricHit, "hit"> & { test: RegExp };

const rules: Rule[] = [
  {
    id: "question",
    group: "PhD",
    label: "A question that can come back no",
    hint: "Name the choice. Leave room for the answer to be no.",
    add: "Question: should I [the choice], if [the constraint I can live with]?",
    test: /\bquestion\s*:|\bshould i\b|\bwhether\b/i,
  },
  {
    id: "years",
    group: "PhD",
    label: "Who, and which years",
    hint: "Say who it is about, and the years. Facts that change need a date.",
    add: "Who: [who this is about]. Years: the last 15, or as of today.",
    test: /\b(years?|as of|last \d+|20\d{2}|this month)\b/i,
  },
  {
    id: "order",
    group: "PhD",
    label: "Where to look, in order",
    hint: "Name the page, the date, what was measured, and who it does not cover. A number stays inside that group.",
    add: "Known: name the page, the date, what it measured, and who it does not cover. If you cannot open it, write missing.",
    test: /\b(original|official|look it up|look up|write missing)\b/i,
  },
  {
    id: "finding",
    group: "PhD",
    label: "A finding is not a guess",
    hint: "Ask for one line per claim: finding or guess. They do not share a sentence.",
    add: "Mark each line finding or guess. A finding and a guess do not share a sentence.",
    test: /\b(finding|guess)\b/i,
  },
  {
    id: "stakes",
    group: "Doctorate",
    label: "The stakes",
    hint: "What is hard to undo, who else is affected, and the date you must choose.",
    add: "Stakes: the hard part to undo is [that]. Who else: [them]. I choose by [date].",
    test: /\b(stakes|hard to undo|who else)\b/i,
  },
  {
    id: "against",
    group: "Doctorate",
    label: "The case against you",
    hint: "Use Grok as an examiner. The strongest case for the other path, tied to a page you can open.",
    add: "Against: the strongest case for the other path, and whether a source you can open supports it.",
    test: /\b(against|strongest case)\b/i,
  },
  {
    id: "verdict",
    group: "Doctorate",
    label: "What would change the verdict",
    hint: "Name the fact that would make you switch. If the reply cannot lose, it was not a defense.",
    add: "What would change the verdict: the fact that would make me switch.",
    test: /\b(change the verdict|would make me|make me switch)\b/i,
  },
  {
    id: "open",
    group: "Above",
    label: "You open one source",
    hint: "Grok can draft the test. It cannot open the page. If the line does not match the page, the line is wrong.",
    add: "I will open one source before I trust a number.",
    test: /\b(open one source|i will open)\b/i,
  },
  {
    id: "middle",
    group: "Above",
    label: "One move you can undo",
    hint: "What you will do, what you will not do, and the date you look again.",
    add: "Middle: one move I can undo. What I will not do. The date I look again.",
    test: /\b(middle\s*:|can undo|look again)\b/i,
  },
  {
    id: "choose",
    group: "Above",
    label: "Do not choose for me",
    hint: "Come back with what you did. A reply that decides your life is a performance.",
    add: "Do not choose for me. I will come back with what I did, and what the plan got wrong.",
    test: /\b(do not choose|don't choose)\b/i,
  },
  {
    id: "pros",
    group: "Both ways",
    label: "The pros, then the cons",
    hint: "Ask for pros first, then cons. If you ask for the answer first, both sides get written to defend it.",
    add: "Pros first, then cons. Do not pick a side before both are written.",
    test: /\bpros\b/i,
  },
  {
    id: "cons",
    group: "Both ways",
    label: "The other side, in full",
    hint: "The cons are not a footnote under the answer you already want.",
    add: "Cons: the strongest reasons not to, written before any recommendation.",
    test: /\bcons\b/i,
  },
  {
    id: "real-middle",
    group: "Both ways",
    label: "A middle you could do this week",
    hint: "Not “it depends” or “both sides have a point.” A schedule, a limit, and a date to check.",
    add: "Middle option: what I will do this week, what I will not do, and the date I check.",
    test: /\b(middle option|middle:)\b/i,
  },
];

const groups = ["PhD", "Doctorate", "Above", "Both ways"] as const;

export function scorePrompt(text: string): RubricHit[] {
  const t = text.trim();
  return rules.map(({ test, ...rule }) => ({ ...rule, hit: t.length > 0 && test.test(t) }));
}

export function scoreCount(hits: RubricHit[]) {
  return hits.filter((h) => h.hit).length;
}

export function heightOf(hits: RubricHit[]) {
  const ready = (group: (typeof groups)[number]) => hits.filter((h) => h.group === group).every((h) => h.hit);
  if (ready("PhD") && ready("Doctorate") && ready("Above")) return "Above a doctorate";
  if (ready("PhD") && ready("Doctorate")) return "Doctorate";
  if (ready("PhD")) return "PhD";
  return "Not a question yet";
}

export function isCostume(text: string) {
  return /\b(god-level|phd-level|ph\.?d\.?-level|above any|be certain|you are a professor)\b/i.test(text);
}

export function fillMissing(text: string, hits: RubricHit[]) {
  const missing = hits.filter((h) => !h.hit);
  const body = text.trim();
  if (missing.length === 0) return body;
  return [body, ...missing.map((h) => h.add)].filter(Boolean).join("\n");
}

const full = `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Who: me, and the person who shares the rent. Years: the last 15.
Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I choose by the end of this month.
Known: look it up before you write. Order: original study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.
Against: the strongest case for staying, and whether a source you can open supports it.
Pros first, then cons. Do not pick a side before both are written.
Cons: the strongest reasons not to, written before any recommendation.
What would change the verdict: the fact that would make me switch.
Middle: a 30-day trial I can undo. What I will not do. The date I look again.
Middle option: what I will do this week, what I will not do, and the date I check.
I will open one source before I trust a number. Do not choose for me. I will come back with what I did, and what the plan got wrong.`;

export const labSeeds: { label: string; text: string }[] = [
  {
    label: "A costume",
    text: "Give me a God-level PhD-level answer, above any expert. Be certain.",
  },
  {
    label: "A PhD ask",
    text: `Question: for people who write for work, do short daily sessions produce more finished pages in a month than one weekly block of the same total time?
Who: adults who write for work. Years: the last 15.
Known: look it up. Order: original study, official page, review, news, posts. If you cannot open it, write missing. Mark each line finding or guess.`,
  },
  {
    label: "A defense",
    text: `Question: should I leave a stable job for a smaller one that pays less but fits my hours, if I can cover rent for six months?
Who: me. Years: as of this month.
Known: look up job changes and hours, not a pay table. Name the page, the date, what it measured, and who it does not cover. If you cannot open it, write missing. Mark each line finding or guess.
Stakes: the hard part to undo is the pay cut. Who else: the person who shares the rent. I choose by the end of this month.
Against: the strongest case for staying, and whether a source you can open supports it.
What would change the verdict: the fact that would make me switch.`,
  },
  { label: "The full height", text: full },
];
