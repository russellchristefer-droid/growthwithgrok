const asks = [
  {
    n: "01",
    name: "Question",
    rule: "Name the choice. The answer is allowed to be no.",
    example: ["Should I leave my stable job for a smaller one", "with better hours, if rent is covered for six months?"],
  },
  {
    n: "02",
    name: "Stakes",
    rule: "What is hard to undo, who else it affects, and the day you decide.",
    example: ["The pay cut is hard to undo. My partner shares", "the rent. I have to decide by March 31."],
  },
  {
    n: "03",
    name: "Look it up",
    rule: "Study first, then the official page, a review, the news, then posts.",
    example: ["Open the 2024 job-tenure page, then the UK pilot that kept full pay.", "If the page will not open, write missing."],
  },
  {
    n: "04",
    name: "Other side",
    rule: "Ask for the strongest reason to do the opposite.",
    example: ["What is the strongest case for staying, and", "does a source I can open support it?"],
  },
  {
    n: "05",
    name: "Next step",
    rule: "One move you can take back. You check one source yourself.",
    example: ["Try the new hours for 30 days. Do not quit yet.", "I will check the rent on day 30."],
  },
] as const;

export function GrowthPlate() {
  return (
    <figure className="mx-auto w-full max-w-md lg:max-w-none">
      <svg viewBox="0 0 560 980" className="h-auto w-full" role="img" aria-label="How to ask, with an example for the question, the stakes, where to look, the other side, and the next step.">
        <rect width="560" height="980" rx="28" fill="#f6fbfb" />
        <rect x="10" y="10" width="540" height="960" rx="20" fill="none" stroke="#163038" strokeWidth="1.25" />
        <rect x="18" y="18" width="524" height="944" rx="16" fill="none" stroke="#c9d8dc" />
        <text x="40" y="56" fill="#0c5c62" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="600" letterSpacing="2.4">
          HOW TO ASK
        </text>
        <text x="520" y="56" fill="#3d5963" fontFamily="Outfit, sans-serif" fontSize="13" textAnchor="end">
          FIVE LINES
        </text>
        <g fill="none" stroke="#163038" strokeOpacity="0.22">
          <ellipse cx="280" cy="188" rx="150" ry="92" />
          <ellipse cx="280" cy="188" rx="112" ry="68" />
          <ellipse cx="280" cy="188" rx="74" ry="46" />
          <ellipse cx="280" cy="188" rx="40" ry="26" />
        </g>
        <ellipse cx="280" cy="188" rx="20" ry="13" fill="none" stroke="#0c5c62" strokeWidth="1.75" />
        <g transform="translate(280 176) scale(2.05) translate(-32 -36)">
          <path d="M32 36C22 34 12 24 16 12c10 2 16 12 16 24z" fill="#0c5c62" />
          <path d="M32 33c8-2 18-6 16-16-8 1-14 8-16 16z" fill="#163038" />
          <rect x="29.6" y="34" width="4.8" height="16" rx="2.4" fill="#163038" />
        </g>
        <path d="M40 300 H520" stroke="#c9d8dc" />
        <text x="40" y="328" fill="#3d5963" fontFamily="Outfit, sans-serif" fontSize="12" letterSpacing="1.4">
          ONE JOB CHOICE, FILLED IN
        </text>
        {asks.map((ask, index) => {
          const y = 372 + index * 112;
          return (
            <g key={ask.n}>
              <text x="40" y={y} fill="#0c5c62" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="600">
                {ask.n}
              </text>
              <text x="78" y={y} fill="#163038" fontFamily="Outfit, sans-serif" fontSize="13" fontWeight="600" letterSpacing="1.1">
                {ask.name.toUpperCase()}
              </text>
              <text x="40" y={y + 22} fill="#3d5963" fontFamily="Outfit, sans-serif" fontSize="14">
                {ask.rule}
              </text>
              <text x="40" y={y + 48} fill="#163038" fontFamily="Outfit, sans-serif" fontSize="14">
                Example: {ask.example[0]}
              </text>
              <text x="40" y={y + 68} fill="#163038" fontFamily="Outfit, sans-serif" fontSize="14">
                {ask.example[1]}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export function Field() {
  return (
    <svg className="pointer-events-none fixed inset-0 -z-10 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <g fill="none" stroke="#163038" strokeOpacity="0.045">
        <ellipse cx="1180" cy="120" rx="420" ry="260" />
        <ellipse cx="1180" cy="120" rx="300" ry="186" />
        <ellipse cx="1180" cy="120" rx="180" ry="112" />
        <ellipse cx="80" cy="820" rx="360" ry="220" />
        <ellipse cx="80" cy="820" rx="220" ry="134" />
      </g>
      <g fill="none" stroke="#0c5c62" strokeOpacity="0.08">
        <ellipse cx="1180" cy="120" rx="88" ry="54" />
        <ellipse cx="80" cy="820" rx="90" ry="56" />
      </g>
    </svg>
  );
}

export function RankRings({ pct }: { pct: number }) {
  const filled = Math.max(0, Math.min(5, Math.round((pct / 100) * 5)));
  return (
    <svg viewBox="0 0 160 160" className="h-28 w-28 shrink-0" aria-hidden>
      {[1, 2, 3, 4, 5].map((ring) => {
        const on = ring <= filled || pct >= 100;
        return (
          <circle
            key={ring}
            cx="80"
            cy="80"
            r={12 + ring * 12}
            fill="none"
            stroke={on ? "#0c5c62" : "#c9d8dc"}
            strokeWidth={on ? 2.4 : 1}
          />
        );
      })}
      <circle cx="80" cy="80" r="6" fill="#163038" />
    </svg>
  );
}