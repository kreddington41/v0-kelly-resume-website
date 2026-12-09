import Image from "next/image"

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

const visuals = [
  {
    src: "/images/ondo/free-your-fiat/minuteman-dollar.png",
    title: "The Minuteman dollar",
    caption: "Fiat in a tricorn hat, breaking for freedom. The July 4th hook in one frame.",
    alt: "A cartoon rolled-up dollar bill wearing a tricorn hat, running through a forest ahead of a line of redcoat soldiers.",
  },
  {
    src: "/images/ondo/free-your-fiat/caged-vs-free.png",
    title: "Caged vs. free range",
    caption: "The whole argument as a split screen: cash stuck behind bars on one side, open pasture on the other.",
    alt: "A split image: dollar bills piled behind iron bars in a grey cell on the left, and cheerful cartoon cows and a chicken in a sunny green field on the right.",
  },
  {
    src: "/images/ondo/free-your-fiat/free-range.png",
    title: "Free range fiat",
    caption: "Dollars that roam. A playful visual metaphor for money that moves on your schedule.",
    alt: "A cartoon cow whose body is a one-dollar bill, walking through a green pasture past a wooden sign that reads Free Range.",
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

      <div className="mt-12 flex flex-col gap-4">
        <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">Creative direction from the brief</p>
  <p className="max-w-3xl text-base leading-relaxed text-pretty text-white/80">
    Playful on purpose. Most finance marketing is either stiff or loud, so I briefed the agency on characters instead: dollars with faces, a Minuteman on the run, cows out to pasture. The humor makes a dry idea, moving cash out of a bank and onchain, easy to get at a glance and fun to share, while the copy carries the accuracy.
  </p>
        <div className="grid gap-4 md:grid-cols-3">
          {visuals.map((visual) => (
            <figure key={visual.src} className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-2xl border border-white/15">
                <Image
                  src={visual.src || "/placeholder.svg"}
                  alt={visual.alt}
                  width={1024}
                  height={1024}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="aspect-square h-auto w-full object-cover"
                />
              </div>
              <figcaption className="flex flex-col gap-1">
                <span className="font-semibold text-white">{visual.title}</span>
                <span className="text-sm leading-6 text-white/70">{visual.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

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
