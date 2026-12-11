"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { ArrowUpRight, Play } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { showcaseGroups, showcasePages } from "./showcase-pages"

const imageDir = "/kraken/institutional"

// The autoplay attribute alone does not start a video swapped in on tab change, so start it explicitly.
function startMutedLoop(video: HTMLVideoElement | null) {
  if (!video) return
  video.muted = true
  video.play().catch(() => {})
}

export function PageShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [testimonialOpen, setTestimonialOpen] = useState(false)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)
  const active = showcasePages[activeIndex]

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [activeIndex])

  const focusTab = (index: number) => {
    setActiveIndex(index)
    tabRefs.current[index]?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = showcasePages.length - 1
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    if (!(event.key in targets)) return
    event.preventDefault()
    focusTab(targets[event.key])
  }

  return (
    <section aria-labelledby="showcase-heading" className="mt-24 border-t border-white/10 pt-12">
      <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">The pages</p>
      <h2 id="showcase-heading" className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {showcasePages.length} pages, one brand
      </h2>
      <p className="mt-5 max-w-2xl leading-7 text-pretty text-white/75">
        The hub, the product pages, a page for each institutional audience, and the Kraken 360 offering for
        protocols. Scroll inside each page to read it as published. The notes alongside explain who it was written
        for and why the copy reads the way it does.
      </p>

      <div role="tablist" aria-label="Kraken Institutional pages" className="mt-8 flex flex-col gap-4">
        {showcaseGroups.map((group) => (
          <div key={group.label} className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
            <span className="w-32 shrink-0 text-xs font-medium tracking-[0.16em] text-white/50 uppercase">
              {group.label}
            </span>
            <div className="flex flex-wrap gap-2">
              {group.pages.map((page) => {
                const index = showcasePages.indexOf(page)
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
                    className={`rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 ${
                      selected
                        ? "border-red-500 bg-red-600 text-white"
                        : "border-white/15 text-white/70 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {page.label}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"
      >
        <div className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-[0_30px_80px_-30px_rgba(239,68,68,0.22)]">
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#0a0a0a] px-4 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </span>
              <span className="flex-1 truncate rounded-md border border-white/10 bg-black px-3 py-1 text-xs text-white/60">
                {active.url}
              </span>
            </div>
            <div
              ref={scrollRef}
              tabIndex={0}
              aria-label={`Scrollable capture of ${active.label} page`}
              className="max-h-[min(78vh,820px)] overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:outline-red-400"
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
                  decoding="async"
                  className="block h-auto w-full"
                />
                {active.video && (
                  <video
                    key={`${active.id}-video`}
                    ref={startMutedLoop}
                    className={`absolute overflow-hidden motion-reduce:hidden ${active.video.blend ? "" : "bg-black"}`}
                    style={{
                      left: `${active.video.left}%`,
                      top: `${active.video.top}%`,
                      width: `${active.video.width}%`,
                      aspectRatio: active.video.aspectRatio,
                      borderRadius: `${active.video.radius}cqw`,
                      objectFit: active.video.fit,
                      objectPosition: active.video.position,
                      mixBlendMode: active.video.blend,
                    }}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={active.video.poster}
                    aria-label={active.video.label}
                  >
                    {active.video.sources.map((source) => (
                      <source key={source.src} src={source.src} type={source.type} />
                    ))}
                  </video>
                )}
                {active.testimonial && (
                  <button
                    key={`${active.id}-testimonial`}
                    type="button"
                    onClick={() => setTestimonialOpen(true)}
                    className="group absolute flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
                    style={{
                      left: `${active.testimonial.left}%`,
                      top: `${active.testimonial.top}%`,
                      width: `${active.testimonial.width}%`,
                      aspectRatio: active.testimonial.aspectRatio,
                      borderRadius: `${active.testimonial.radius}cqw`,
                    }}
                  >
                    <span className="sr-only">Play video: {active.testimonial.title}</span>
                    <span
                      aria-hidden="true"
                      className="flex size-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg ring-4 ring-black/40 transition-transform group-hover:scale-110"
                    >
                      <Play className="size-6 translate-x-0.5 fill-current" />
                    </span>
                  </button>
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
              className="inline-flex items-center gap-1 text-red-300 underline decoration-red-300/40 underline-offset-4 hover:decoration-red-300"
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
              <dt className="text-xs font-medium tracking-[0.16em] text-red-400 uppercase">Who it&apos;s for</dt>
              <dd className="leading-7 text-white/85">{active.icp}</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs font-medium tracking-[0.16em] text-red-400 uppercase">What they&apos;re weighing</dt>
              <dd className="leading-7 text-white/85">{active.concern}</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium tracking-[0.16em] text-white/50 uppercase">Copy and layout decisions</p>
            <ul className="flex flex-col gap-4">
              {active.decisions.map((decision) => (
                <li key={decision} className="flex gap-3 leading-7 text-white/80">
                  <span className="mt-3 h-px w-4 shrink-0 bg-red-400" aria-hidden="true" />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {active.testimonial && (
        <Dialog open={testimonialOpen} onOpenChange={setTestimonialOpen}>
          <DialogContent className="max-w-[calc(100%-2rem)] gap-3 border-white/10 bg-[#0a0a0a] p-3 text-white sm:max-w-4xl [&>button]:text-white">
            <div className="flex flex-col gap-1 px-2 pt-1 pr-10">
              <DialogTitle className="text-base">{active.testimonial.title}</DialogTitle>
              <DialogDescription className="text-white/60">{active.testimonial.description}</DialogDescription>
            </div>
            <video
              src={active.testimonial.src}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="aspect-video w-full rounded-lg bg-black"
            />
          </DialogContent>
        </Dialog>
      )}
    </section>
  )
}
