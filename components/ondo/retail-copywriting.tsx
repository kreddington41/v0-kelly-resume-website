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

const webDiscoveryReasons = [
  {
    label: "No jargon whatsoever",
    body: "\u201cFind new tokens and see what\u2019s moving now.\u201d Anyone who has opened a trading app knows what that means, with nothing to decode first.",
  },
  {
    label: "Show, don\u2019t tell",
    body: "I wrote the post and proposed the approach: keep the copy short and let a product walkthrough do the explaining, so people watch the feature work instead of reading about it.",
  },
  {
    label: "Built around the pain point",
    body: "The real pain with discovery tools is filtering through the noise, so the post is structured around it. It announces the feature, then shows what's trending (\u201cfind new tokens and see what\u2019s moving now\u201d), then names the problem and fixes it in the same line: built-in spam filtering \u201cto cut through the noise.\u201d Calling out the pain directly is what builds trust, and it keeps the message short and clear.",
  },
]

function XPostLink({ id, label }: { id: string; label: string }) {
  return (
    <a
      href={`https://x.com/fomo/status/${id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-red-400/60 hover:bg-red-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
    >
      {label}
      <ArrowUpRight className="size-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

function EmbeddedPost({ id }: { id: string }) {
  return (
    <div data-theme="dark" className="ondo-tweet">
      <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-white/[0.04]" aria-hidden="true" />}>
        <Tweet id={id} />
      </Suspense>
    </div>
  )
}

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

function CardIntro({ kicker, title, body }: { kicker: string; title: React.ReactNode; body: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">{kicker}</p>
      <h3 className="text-2xl font-semibold tracking-tight text-balance text-white">{title}</h3>
      <p className="leading-7 text-pretty text-white/80">{body}</p>
    </div>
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
        through compliance. Here are three examples from fomo.
      </p>

      <div className="mt-10 flex flex-col gap-6">
        <article className="grid gap-8 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-6">
            <CardIntro
              kicker="Brand positioning"
              title={<>&ldquo;A trading app for the rest of us.&rdquo;</>}
              body="My suggestion to the fomo team for a reply under the Solana Foundation post featuring Paul Erlanger."
            />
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
          </div>
          <ReasonList items={restOfUsReasons} />
        </article>

        <article className="grid gap-8 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-6">
            <CardIntro
              kicker="Feature launch"
              title="TWAP orders on fomo"
              body="A feature thread that explains a pro trading tool to a retail audience and handles the compliance details in the same thread."
            />
            <EmbeddedPost id="2117349665377333708" />
            <XPostLink id="2117349665377333708" label="View the thread on X" />
          </div>
          <ReasonList items={twapReasons} />
        </article>

        <article className="grid gap-8 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-6">
            <CardIntro
              kicker="Product launch"
              title="Web Discovery on fomo"
              body="A launch post that keeps the copy to two lines and lets a product walkthrough video show how the feature works."
            />
            <EmbeddedPost id="2115172248801919186" />
            <XPostLink id="2115172248801919186" label="View the post on X" />
          </div>
          <ReasonList items={webDiscoveryReasons} />
        </article>
      </div>
    </section>
  )
}
