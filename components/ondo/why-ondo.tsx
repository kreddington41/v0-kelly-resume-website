const missions = [
  {
    company: "WisdomTree Prime",
    mission: "Putting the future of finance in your hands: real assets, programmable money, and always-on access.",
    work: "Retail campaigns and app copy for tokenized funds, onchain gold, and stablecoin ramps.",
  },
  {
    company: "Kraken",
    mission: "Accelerate the global adoption of crypto so that everyone can achieve true financial freedom and inclusion.",
    work: "Launch campaigns, product marketing, and the voice systems behind consumer and institutional content.",
  },
  {
    company: "Solana",
    mission: "Internet capital markets: global, always-on markets where any asset can be issued and traded onchain.",
    work: "Founder stories showing the teams building those markets, told in their own words.",
  },
]

export function WhyOndo() {
  return (
    <section id="why-ondo" aria-labelledby="why-ondo-heading" className="mt-16 border-t border-white/15 pt-10">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Why Ondo</p>
        <h2 id="why-ondo-heading" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          The work I&apos;ve been doing, at the place it matters most.
        </h2>
        <p className="mt-5 leading-8 text-pretty text-white/85">
          Every team I&apos;ve written for has been working toward the same idea from a different angle. Ondo is
          where those angles come together.
        </p>
      </div>

      <ol className="mt-10 flex flex-col border-t border-white/15">
        {missions.map((item) => (
          <li
            key={item.company}
            className="grid gap-3 border-b border-white/15 py-6 md:grid-cols-[180px_1fr_1fr] md:gap-8"
          >
            <p className="font-semibold text-white">{item.company}</p>
            <p className="leading-7 text-pretty text-white/90">{item.mission}</p>
            <p className="text-sm leading-6 text-pretty text-white/60">{item.work}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-2xl border border-red-500/40 bg-red-950/30 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Ondo Finance</p>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          Institutional-grade finance, delivered onchain.
        </p>
        <p className="mt-4 max-w-3xl leading-7 text-pretty text-white/80">
          Real assets like Treasuries and public stocks, brought onchain with compliance first, for everyone.
          It&apos;s the same freedom and access I&apos;ve been writing about, now backed by the assets that make it
          real. I want to help tell that story.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href="mailto:kreddington41@gmail.com"
          className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-500"
        >
          kreddington41@gmail.com
        </a>
        <a
          href="https://www.linkedin.com/in/kellyreddington"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-red-400 hover:text-red-400"
        >
          LinkedIn
        </a>
      </div>
    </section>
  )
}
