const sequence = [
  {
    name: "Promise",
    body: "The hero names the audience and makes one clear claim. The visitor knows within seconds that this page was written for them.",
  },
  {
    name: "Proof",
    body: "Credibility comes right after the promise: client and partner logos, regulated entities, and track record, before any feature list.",
  },
  {
    name: "Capabilities",
    body: "Benefits framed as outcomes the audience already measures, like capital efficiency, uptime, and segregation, with the numbers attached.",
  },
  {
    name: "Workflows",
    body: "How Kraken plugs into an existing operation: subaccounts, connectivity standards, and data feeds. This section is for the operations team, not only the PM.",
  },
  {
    name: "Related products",
    body: "Clear paths into Prime, Custody, OTC, and Futures, so each landing page also works as an entry point to the wider institutional suite.",
  },
  {
    name: "Conversation",
    body: "One qualified contact form that asks for assets and trading volume. It sets up a high-touch sales motion rather than a self-serve signup.",
  },
]

export function PageArchitecture() {
  return (
    <section aria-labelledby="architecture-heading" className="mt-24 border-t border-white/10 pt-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="flex flex-col gap-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-violet-400 uppercase">Information architecture</p>
          <h2 id="architecture-heading" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            One skeleton, tuned for each buyer
          </h2>
          <p className="leading-7 text-pretty text-white/75">
            Each ICP got its own landing page, but every page follows the same order of persuasion. That kept the brand
            consistent across audiences, made new pages fast to produce, and meant a visitor moving between them never
            had to relearn the layout.
          </p>
          <p className="leading-7 text-pretty text-white/75">
            What changes from page to page is the promise, the proof, and the vocabulary. What stays the same is the
            logic: earn trust first, explain second, ask third.
          </p>
        </div>

        <ol className="grid gap-3 sm:grid-cols-2" aria-label="Page sequence">
          {sequence.map((item, index) => (
            <li key={item.name} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-sm text-violet-400" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="font-semibold">{item.name}</h3>
              </div>
              <p className="text-sm leading-6 text-white/70">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
