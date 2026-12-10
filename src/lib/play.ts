export type Move = {
  id: string;
  label: string;
  you: string;
  grok: string;
  good: boolean;
  why: string;
};

export type Round = {
  id: string;
  setup: string;
  moves: Move[];
};

export const rounds: Round[] = [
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
        why: "No question, no search. Grok matches the vibe of the post.",
      },
      {
        id: "costume",
        label: "Sound smart",
        you: "You are a professor. Give me a PhD-level take. Be impressive.",
        grok: "Certainly. A large set of studies points to a rich and nuanced picture, and experts agree the question rewards careful thought.",
        good: false,
        why: "You asked it to sound smart. You got longer words and still no source.",
      },
      {
        id: "real",
        label: "Ask for real",
        you: "Question: for teens, do short daily sessions beat one cram of the same time for remembering vocab? Look up studies first. If you cannot open it, write missing.",
        grok: "I can point at reviews of spaced study: people remember more later than if they cram. Those reviews are not a study of your exact class. I am not using the post as proof.",
        good: true,
        why: "A real question, a place to look first, and permission to say missing.",
      },
    ],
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
        why: "You froze a recap into a claim with your name on it.",
      },
      {
        id: "tone",
        label: "Make it sound academic",
        you: "Rewrite it so it sounds more academic.",
        grok: "The existing literature strongly suggests an advantage. A citation can be supplied if needed.",
        good: false,
        why: "A fancier tone is not a source. It just got harder to argue with.",
      },
      {
        id: "attack",
        label: "Look, then disagree",
        you: "That is a recap. Find the study or write missing. Then give the strongest source that disagrees.",
        grok: "The blog cites a review I can name and date. The limit: the tests were mostly word lists, not your homework. A disagreeing study would have to show no benefit on a later test. I do not have one I can open.",
        good: true,
        why: "You sent it to a better source and asked what could be wrong.",
      },
    ],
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
        why: "A hack skips the evidence and invents a lifestyle.",
      },
      {
        id: "should",
        label: "What should I do?",
        you: "What should I do?",
        grok: "You should do what feels sustainable and believe in yourself.",
        good: false,
        why: "No sides, no date, no plan. A poster, not a decision.",
      },
      {
        id: "middle",
        label: "Pros, cons, middle",
        you: "Pros, cons, then one plan for 14 days. Daily 25 minutes, or one cram. Say what would change it. Do not pick for me.",
        grok: "Pros of daily: the reviews favor remembering later. Cons: you may skip days and call it failure. Middle option: 25 minutes after school for 14 days, one practice test on day 14. Change it if you open a source that shows no benefit for your kind of test.",
        good: true,
        why: "Pros, cons, a middle option with a date, and the fact that would change it.",
      },
    ],
  },
];
