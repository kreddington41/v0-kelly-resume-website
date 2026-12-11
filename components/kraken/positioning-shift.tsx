const shifts = [
  {
    from: "An exchange",
    to: "Infrastructure",
    why: "Funds don't speculate on a venue, they build on one. Calling it infrastructure moved Kraken from something you use to something you depend on.",
  },
  {
    from: "Excitement",
    to: "Assurance",
    why: "Crypto-native energy reads as risk to an investment committee. The tone got calmer and more declarative, closer to a prime broker than a trading app.",
  },
  {
    from: "Crypto shorthand",
    to: "Institutional vocabulary",
    why: "Custody, settlement, capital efficiency, governance, segregation. Using the buyer's own language showed Kraken understood their world.",
  },
  {
    from: "Adjectives",
    to: "Verifiable specifics",
    why: "\u201CFast\u201D became 2.5ms round-trip latency. \u201CSecure\u201D became bankruptcy-remote, segregated custody. A due-diligence team can check specifics.",
  },
  {
    from: "One page for everyone",
    to: "A page per ICP",
    why: "A hedge fund CTO and an ETF issuer have different fears. Each audience got its own page and its own reason to believe.",
  },
]

export function PositioningShift() {
  return (
    <section aria-labelledby="shift-heading" className="mt-24 border-t border-white/10 pt-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="flex flex-col gap-5 lg:sticky lg:top-10 lg:self-start">
          <p className="text-xs font-semibold tracking-[0.2em] text-violet-400 uppercase">The tension</p>
          <h2 id="shift-heading" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Keep the credibility. Change the register.
          </h2>
          <p className="leading-7 text-pretty text-white/75">
            {"Kraken's crypto-native edge is real equity. It signals deep expertise and over a decade of surviving cycles. But the same voice that wins traders can make a compliance officer nervous."}
          </p>
          <p className="leading-7 text-pretty text-white/75">
            The goal was not to sand the brand down. It was to show that Kraken had matured into a serious
            contender, one that could educate an institution, answer its hard questions, and earn a place in its
            operating stack.
          </p>
        </div>

        <ol className="flex flex-col" aria-label="Positioning shifts">
          {shifts.map((shift) => (
            <li key={shift.to} className="flex flex-col gap-3 border-b border-white/10 py-6 first:pt-0 last:border-b-0">
              <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl font-medium sm:text-2xl">
                <span className="text-white/40 line-through decoration-white/25">{shift.from}</span>
                <span className="text-violet-400" aria-hidden="true">
                  {"\u2192"}
                </span>
                <span className="sr-only">became</span>
                <span className="text-white">{shift.to}</span>
              </p>
              <p className="max-w-xl leading-7 text-white/70">{shift.why}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
