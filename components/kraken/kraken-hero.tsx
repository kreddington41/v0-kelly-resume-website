const facts = [
  { term: "Role", detail: "Senior Product Marketing, Kraken Institutional" },
  { term: "Scope", detail: "Copywriting, information architecture, branding, page layout" },
  { term: "Audiences", detail: "Hedge funds, asset managers, protocol teams" },
  { term: "Principles", detail: "Trust, transparency, operational efficiency" },
]

export function KrakenHero() {
  return (
    <section aria-labelledby="kraken-hero-heading" className="pt-16 pb-4 sm:pt-24">
      <p className="text-xs font-semibold tracking-[0.2em] text-violet-400 uppercase">
        Case study · Kraken Institutional
      </p>
      <h1
        id="kraken-hero-heading"
        className="mt-5 max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl"
      >
        Taking a crypto-native brand to the institutional table.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-white/80">
        My first project at Kraken: rebuilding the Kraken Institutional web presence. Kraken earned its name as an
        edgy, crypto-native exchange. Institutions needed to see something else, a mature, respected authority they
        could trust to guide them through their digital assets journey.
      </p>

      <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.term} className="flex flex-col gap-2 bg-[#0b0912] p-5">
            <dt className="text-xs font-medium tracking-[0.16em] text-white/50 uppercase">{fact.term}</dt>
            <dd className="leading-6 text-white/90">{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
