const audiences = [
  {
    label: "For retail",
    note: "Plain, warm, one idea per line",
    copy: "Your dollars, earning Treasury yield. Onchain, always on, and yours to move whenever you want.",
  },
  {
    label: "For institutions",
    note: "Precise, mechanism-first",
    copy: "Tokenized exposure to short-term U.S. Treasuries, with onchain settlement, 24/7 transferability, and composability across DeFi venues.",
  },
  {
    label: "For legal & compliance",
    note: "Nothing implied, nothing buried",
    copy: "Tokens represent interests in a fund holding short-term U.S. Treasuries. Yield is variable and not guaranteed. Available only to eligible investors in permitted jurisdictions.",
  },
]

export function OndoHero() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mb-8 flex items-center gap-3 text-xs font-medium tracking-[0.24em] text-red-300 uppercase">
        <span className="h-px w-10 bg-red-500" />
        Written for Ondo Finance
      </div>

      <h1 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
        Real-world assets deserve <span className="text-red-500">real-world words.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 text-pretty">
        I write the sentences between Wall Street and the chain, for WisdomTree, Kraken, and the Solana Foundation.
        The job is saying the same true thing to very different readers. Here&apos;s one idea, three ways.
      </p>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {audiences.map((audience) => (
          <figure
            key={audience.label}
            className="flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/[0.03] p-6"
          >
            <figcaption className="flex flex-col gap-1">
              <span className="text-xs font-medium tracking-[0.2em] text-red-300 uppercase">{audience.label}</span>
              <span className="text-sm text-white/60">{audience.note}</span>
            </figcaption>
            <blockquote className="text-lg leading-relaxed text-white text-pretty">
              &ldquo;{audience.copy}&rdquo;
            </blockquote>
          </figure>
        ))}
      </div>

      <p className="mt-4 text-sm text-white/55">
        Spec copy for a tokenized Treasuries product. Same facts, three audiences, zero overpromising.
      </p>
    </section>
  )
}
