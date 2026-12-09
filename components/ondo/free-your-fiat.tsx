const strategy = [
  {
    label: "The insight",
    body: "Self-directed retail investors are skeptical of institutions by default. Freedom over your own financial future is something they already believe in, and they don't need to be sold on it.",
  },
  {
    label: "The timing",
    body: "Four weeks leading up to and including the week of July 4th, so the message hit when that American idea of freedom was already on everyone's mind.",
  },
  {
    label: "The restraint",
    body: "No shots at the banks. \u201cFiat\u201d does the filtering: crypto-natives get it right away, and the copy stays focused on what the app lets you do. The audience works out the rest.",
  },
]

const excerpts = [
  {
    heading: "Your Money on Your Time",
    body: "Access to your money shouldn\u2019t be dictated by \u201cbusiness hours\u201d or the time it takes for a check to clear.",
  },
  {
    heading: "Trust in Trustless",
    body: "All transactions live on a transparent, verifiable blockchain, not a company\u2019s private server.",
  },
  {
    heading: "Freedom to Spend, Anywhere, Anytime",
    body: "Every purchase you make with your WisdomTree Prime Visa Debit card is a statement of independence and control over your money.",
  },
]

const disciplines = ["Campaign concept", "Creative briefs", "Landing page copy", "Launch social", "Agency direction"]

export function FreeYourFiat() {
  return (
    <section id="free-your-fiat" aria-labelledby="free-your-fiat-heading" className="mt-16 border-t border-white/15 pt-10">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Campaigns</p>
          <h2 id="free-your-fiat-heading" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Free Your Fiat
          </h2>
          <p className="mt-2 text-sm text-white/60">WisdomTree Prime with Circle</p>
          <p className="mt-5 text-lg leading-8 text-pretty text-white">
            A July 4th campaign that tied WisdomTree Prime to something people already cared about deeply: freedom
            and control over their own financial future.
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl border border-red-400/30 bg-red-500/10 p-6">
          <p className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">15,000+</p>
          <p className="leading-7 text-white/85">
            app downloads in four weeks, making it the most successful campaign WisdomTree Prime ever ran.
          </p>
        </div>
      </div>

      <dl className="mt-12 grid gap-6 md:grid-cols-3">
        {strategy.map((item) => (
          <div key={item.label} className="flex flex-col gap-2 border-t border-red-500/60 pt-4">
            <dt className="font-semibold text-white">{item.label}</dt>
            <dd className="text-sm leading-6 text-white/75">{item.body}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">From the landing page</p>
        <p className="mt-4 text-2xl font-semibold tracking-tight text-balance text-white sm:text-3xl">
          It&apos;s time to Free Your Fiat.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {excerpts.map((item) => (
            <blockquote key={item.heading} className="flex flex-col gap-2">
              <p className="font-semibold text-white">{item.heading}</p>
              <p className="leading-7 text-white/80">{item.body}</p>
            </blockquote>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">My role</p>
        <ul className="flex flex-wrap gap-2" aria-label="My role">
          {disciplines.map((discipline) => (
            <li
              key={discipline}
              className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-sm leading-6 text-white/90"
            >
              {discipline}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
