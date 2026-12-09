import { Suspense } from "react"
import Image from "next/image"
import { Tweet } from "react-tweet"
import { ArrowUpRight } from "lucide-react"

const restOfUsReasons = [
  {
    label: "Reinforces the mission",
    body: "Posted under the Solana Foundation feature on Paul Erlanger, it put fomo's whole reason for existing into seven words, right where new people were finding the brand.",
  },
  {
    label: "Us vs. them",
    body: "\u201cThe rest of us\u201d puts retail on one side and institutions on the other without naming anyone. It's one of the immutable laws of branding: define yourself by what you stand against.",
  },
  {
    label: "Simple for first-timers",
    body: "Someone who has never heard of fomo knows exactly what it is and who it's for after one read. No jargon, no feature list.",
  },
]

const twapReasons = [
  {
    label: "Plain language",
    body: "Explains what TWAP orders let you do, splitting a trade up over time, without leaning on trading jargon.",
  },
  {
    label: "Compliance in the thread",
    body: "The follow-up post states clearly who the feature is available to, covering the jurisdictional requirements without burying them.",
  },
  {
    label: "Control, implied",
    body: "Laying out the scheduling intervals shows a self-directed investor how much control they have over their positions, without having to say it.",
  },
]

function ReasonList({ items }: { items: { label: string; body: string }[] }) {
  return (
    <dl className="flex flex-col gap-5">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1 border-t border-white/10 pt-4">
          <dt className="font-semibold text-white">{item.label}</dt>
          <dd className="text-sm leading-6 text-white/75">{item.body}</dd>
        </div>
      ))}
    </dl>
  )
}

export function RetailCopywriting() {
  return (
    <section
      id="retail-copywriting"
      aria-labelledby="retail-copywriting-heading"
      className="mt-16 border-t border-white/15 pt-10"
    >
      <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Retail copywriting</p>
      <h2 id="retail-copywriting-heading" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Writing for the rest of us
      </h2>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-pretty text-white">
        Retail copy has to be clear enough for someone seeing a brand for the first time and accurate enough to get
        through compliance. Here are two examples from fomo.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <article className="flex flex-col gap-6 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">Brand positioning</p>
            <h3 className="text-2xl font-semibold tracking-tight text-balance text-white">
              &ldquo;A trading app for the rest of us.&rdquo;
            </h3>
            <p className="leading-7 text-white/80">
              My suggestion to the fomo team for a reply under the Solana Foundation post featuring Paul Erlanger.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/15">
            <Image
              src="/images/ondo/retail/fomo-rest-of-us.png"
              alt="A post from the verified fomo account on X, dated October 22, that reads: A trading app for the rest of us."
              width={1284}
              height={168}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-auto w-full"
            />
          </div>

          <ReasonList items={restOfUsReasons} />
        </article>

        <article className="flex flex-col gap-6 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">Feature launch</p>
            <h3 className="text-2xl font-semibold tracking-tight text-balance text-white">TWAP orders on fomo</h3>
            <p className="leading-7 text-white/80">
              A feature thread that explains a pro trading tool to a retail audience and handles the compliance
              details in the same thread.
            </p>
          </div>

  <div data-theme="dark" className="[&_.react-tweet-theme]:!my-0 [&_.react-tweet-theme]:!w-full [&_.react-tweet-theme]:!max-w-none [&_.react-tweet-theme]:[--tweet-bg-color:#000] [&_.react-tweet-theme]:[--tweet-bg-color-hover:#0a0a0a] [&_.react-tweet-theme]:[--tweet-border:1px_solid_rgba(255,255,255,0.15)] [&_.react-tweet-theme]:[--tweet-color-blue-secondary:#f87171] [&_.react-tweet-theme]:[--tweet-color-blue-primary:#f87171]">
  <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-white/[0.04]" aria-hidden="true" />}>
  <Tweet id="2117349665377333708" />
  </Suspense>
  </div>

  <a
  href="https://x.com/fomo/status/2117349665377333708"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-red-400/60 hover:bg-red-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
          >
            View the thread on X
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>

          <ReasonList items={twapReasons} />
        </article>
      </div>
    </section>
  )
}
