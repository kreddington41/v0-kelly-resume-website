"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { ArrowUpRight } from "lucide-react"

type ShowcasePage = {
  id: string
  label: string
  url: string
  image: { base: string; width: number; height: number; alt: string }
  video?: { src: string; fallback: string; poster: string }
  source: { label: string; href: string; note: string }
  icp: string
  concern: string
  headline: string
  decisions: string[]
}

const pages: ShowcasePage[] = [
  {
    id: "hedge-funds",
    label: "Hedge Funds",
    url: "kraken.com/institutions/hedge-funds",
    image: {
      base: "kraken-hedge-funds",
      width: 1440,
      height: 4342,
      alt: "Full-page capture of the Kraken Institutional page for hedge funds",
    },
    source: {
      label: "Internet Archive snapshot",
      href: "https://web.archive.org/web/20260717162441/https://www.kraken.com/institutions/hedge-funds",
      note: "Archived July 17, 2026",
    },
    icp: "Hedge funds and trading firms running complex, multi-venue strategies.",
    concern: "Execution quality, counterparty risk, and whether the infrastructure holds up under load.",
    headline: "Trading infrastructure trusted by hedge funds worldwide",
    decisions: [
      "Led with \u201Cinfrastructure,\u201D not \u201Cexchange,\u201D so Kraken reads as something a fund builds on.",
      "\u201CBuilt for performance\u201D swaps adjectives for figures a CTO can check: 2.5ms round-trip latency, 99.9% uptime, over a million requests per minute.",
      "Custody uses the language of risk committees: qualified custodian, fully segregated, bankruptcy-remote, independent audit standards.",
      "The workflows section speaks to operations: subaccounts per strategy, FIX 4.4 connectivity, and L3 data for backtesting.",
    ],
  },
  {
    id: "asset-managers",
    label: "Asset Managers",
    url: "kraken.com/institutions/asset-managers",
    image: {
      base: "kraken-asset-managers",
      width: 1440,
      height: 4452,
      alt: "Full-page capture of the Kraken Institutional page for asset managers",
    },
    source: {
      label: "Internet Archive snapshot",
      href: "https://web.archive.org/web/20260620100024/https://www.kraken.com/institutions/asset-managers",
      note: "Archived June 20, 2026",
    },
    icp: "Asset managers, ETF issuers, and allocators entering or scaling in digital assets.",
    concern: "Regulatory comfort, vendor consolidation, and the reputational risk of a crypto counterparty.",
    headline: "Where asset managers maximize capital efficiency",
    decisions: [
      "The subhead promises \u201Ca single, regulated access point\u201D to custody, execution, and staking. Consolidation is the efficiency story.",
      "Credibility comes before product: CF Benchmarks, a Kraken company, is named as the index provider for BlackRock, NYDIG, and WisdomTree.",
      "\u201COver a decade supporting institutions\u201D turns crypto-native roots into experience rather than risk.",
      "Market data is framed as \u201Ctransparent, granular\u201D and tied to portfolio modeling, pricing, and research, which is how this buyer works.",
    ],
  },
  {
    id: "kraken-360",
    label: "Kraken 360",
    url: "kraken.com/institutions/kraken-360",
    image: {
      base: "kraken-360",
      width: 1440,
      height: 8609,
      alt: "Full-page capture of Kraken 360, the full-stack launch partner for protocols",
    },
    video: {
      src: "/kraken/institutional/kraken-360-launch-film.mp4",
      fallback:
        "https://assets-cms.kraken.com/files/51n36hrp/facade/b67265dd790bc51e8093f6c8ba45545c7b79814a.mp4",
      poster: "/kraken/institutional/kraken-360-video-poster.jpg",
    },
    source: {
      label: "View live page",
      href: "https://www.kraken.com/institutions/kraken-360",
      note: "Captured from the live page, December 2026",
    },
    icp: "Protocol foundations and token teams, from pre-TGE through scale.",
    concern: "Juggling separate vendors for listings, liquidity, custody, staking, and growth during a high-stakes launch.",
    headline: "The full-stack launch partner for protocols",
    decisions: [
      "\u201CPartner,\u201D not provider. \u201CEnd-to-end support from pre-TGE to scale\u201D promises a relationship, not a transaction.",
      "A logo wall of Algorand, Aptos, Avalanche, and others sits directly under the promise: \u201CFrom listing to infrastructure, trusted by leading protocols.\u201D",
      "The launch film opens on the problem, \u201CLaunching a protocol isn\u2019t just one thing,\u201D before introducing the solution.",
      "\u201CThe launch stack\u201D groups six service lines into a sequence a foundation can map onto its own roadmap, with custody through a Wyoming-chartered SPDI.",
    ],
  },
]

const imageDir = "/kraken/institutional"

export function PageShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)
  const active = pages[activeIndex]

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [activeIndex])

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
    if (!direction) return
    event.preventDefault()
    const next = (index + direction + pages.length) % pages.length
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section aria-labelledby="showcase-heading" className="mt-24 border-t border-white/10 pt-12">
      <p className="text-xs font-semibold tracking-[0.2em] text-violet-400 uppercase">The pages</p>
      <h2 id="showcase-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        Three buyers, three pages, one brand
      </h2>
      <p className="mt-5 max-w-2xl leading-7 text-pretty text-white/75">
        Scroll inside each page to read it as published. The notes alongside explain who it was written for and why
        the copy reads the way it does.
      </p>

      <div role="tablist" aria-label="Kraken Institutional pages" className="mt-8 flex flex-wrap gap-2">
        {pages.map((page, index) => {
          const selected = index === activeIndex
          return (
            <button
              key={page.id}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`tab-${page.id}`}
              aria-selected={selected}
              aria-controls={`panel-${page.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${
                selected
                  ? "border-violet-500 bg-violet-600 text-white"
                  : "border-white/15 text-white/70 hover:border-white/30 hover:text-white"
              }`}
            >
              {page.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"
      >
        <div className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#14111d] shadow-[0_30px_80px_-30px_rgba(123,97,255,0.35)]">
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#100d18] px-4 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </span>
              <span className="flex-1 truncate rounded-md border border-white/10 bg-[#0b0912] px-3 py-1 text-xs text-white/60">
                {active.url}
              </span>
            </div>
            <div
              ref={scrollRef}
              tabIndex={0}
              aria-label={`Scrollable capture of ${active.label} page`}
              className="max-h-[min(78vh,820px)] overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:outline-violet-400"
            >
              <div className="relative [container-type:inline-size]">
                {/* eslint-disable-next-line @next/next/no-img-element -- srcset keeps the 2x capture sharp on retina screens */}
                <img
                  key={active.id}
                  src={`${imageDir}/${active.image.base}.webp`}
                  srcSet={`${imageDir}/${active.image.base}.webp 1440w, ${imageDir}/${active.image.base}@2x.jpg 2880w`}
                  sizes="(max-width: 1024px) 100vw, 640px"
                  width={active.image.width}
                  height={active.image.height}
                  alt={active.image.alt}
                  className="block h-auto w-full"
                />
                {active.video && (
                  <video
                    key={`${active.id}-video`}
                    className="absolute top-[19.8746%] left-[21.3194%] aspect-video w-[57.3611%] overflow-hidden rounded-[1.46cqw] bg-[#0b0912] object-contain motion-reduce:hidden"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={active.video.poster}
                    aria-label="Kraken 360 launch film"
                  >
                    <source src={active.video.src} type="video/mp4" />
                    <source src={active.video.fallback} type="video/mp4" />
                  </video>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-1 text-sm text-white/55">
            <span>{active.source.note}</span>
            <a
              href={active.source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-violet-300 underline decoration-violet-300/40 underline-offset-4 hover:decoration-violet-300"
            >
              {active.source.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-10 lg:self-start" aria-label={`${active.label} notes`}>
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium tracking-[0.16em] text-white/50 uppercase">Headline</p>
            <p className="text-2xl leading-snug font-semibold text-balance">{active.headline}</p>
          </div>

          <dl className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex flex-col gap-1">
              <dt className="text-xs font-medium tracking-[0.16em] text-violet-400 uppercase">Who it&apos;s for</dt>
              <dd className="leading-7 text-white/85">{active.icp}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs font-medium tracking-[0.16em] text-violet-400 uppercase">What they&apos;re weighing</dt>
              <dd className="leading-7 text-white/85">{active.concern}</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium tracking-[0.16em] text-white/50 uppercase">Copy and layout decisions</p>
            <ul className="flex flex-col gap-4">
              {active.decisions.map((decision) => (
                <li key={decision} className="flex gap-3 leading-7 text-white/80">
                  <span className="mt-3 h-px w-4 shrink-0 bg-violet-400" aria-hidden="true" />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
