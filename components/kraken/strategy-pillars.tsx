import { ShieldCheck, Eye, Workflow } from "lucide-react"

const pillars = [
  {
    icon: ShieldCheck,
    name: "Trust",
    question: "Will my assets be safe, and will this counterparty still be here?",
    approach:
      "Lead with regulation, custody structure, and longevity before any product pitch. Let established institutions vouch for Kraken.",
    proof: [
      "Qualified custodian with fully segregated, bankruptcy-remote custody",
      "Kraken Financial, a Wyoming-chartered SPDI",
      "CF Benchmarks named as index provider for BlackRock, NYDIG, and WisdomTree",
    ],
  },
  {
    icon: Eye,
    name: "Transparency",
    question: "Can I see how this works well enough to defend it to my board?",
    approach:
      "Replace marketing claims with measurable figures and plain descriptions of how each service actually operates.",
    proof: [
      "Published latency, uptime, and request throughput",
      "Independent audit standards called out by name",
      "L3 and enriched market data for modeling, pricing, and research",
    ],
  },
  {
    icon: Workflow,
    name: "Operational efficiency",
    question: "How many vendors, integrations, and approvals will this take?",
    approach:
      "Position Kraken as one regulated access point that consolidates the stack, and show how it plugs into existing workflows.",
    proof: [
      "Custody, execution, staking, and financing on a single platform",
      "Subaccounts for strategy separation and permissioning",
      "API, WebSocket, REST, and FIX 4.4 connectivity with IP allowlisting",
    ],
  },
]

export function StrategyPillars() {
  return (
    <section aria-labelledby="pillars-heading" className="mt-24 border-t border-white/10 pt-12">
      <p className="text-xs font-semibold tracking-[0.2em] text-violet-400 uppercase">The approach</p>
      <h2 id="pillars-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Three questions every institution asks before it signs
      </h2>
      <p className="mt-5 max-w-2xl leading-7 text-pretty text-white/75">
        Every headline, section, and proof point had to answer at least one of these. If a line of copy did not build
        trust, add transparency, or make operations easier, it came out.
      </p>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {pillars.map((pillar) => (
          <article
            key={pillar.name}
            className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <pillar.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-semibold">{pillar.name}</h3>
            </div>
            <p className="text-lg leading-7 text-pretty text-white">
              {"\u201C"}
              {pillar.question}
              {"\u201D"}
            </p>
            <p className="leading-7 text-white/70">{pillar.approach}</p>
            <div className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-5">
              <p className="text-xs font-medium tracking-[0.16em] text-white/50 uppercase">On the page</p>
              <ul className="flex flex-col gap-2">
                {pillar.proof.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-6 text-white/80">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-violet-400" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
