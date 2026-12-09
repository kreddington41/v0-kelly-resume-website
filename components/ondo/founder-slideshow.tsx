"use client"

import { useState, type ReactNode } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"
import { InterviewGuidePanel } from "@/components/ondo/interview-guide-panel"
import { InterviewPdfSheet } from "@/components/ondo/interview-pdf-sheet"
import type { InterviewGuide } from "@/components/ondo/interview-guides"

export type FounderSlide = {
  id: string
  company: string
  founder: string
  descriptor: string
  href: string
  embed: ReactNode
  guide?: InterviewGuide
  guideSlug?: string
}

export function FounderSlideshow({ slides }: { slides: FounderSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = slides[activeIndex]
  const goTo = (index: number) => setActiveIndex((index + slides.length) % slides.length)

  return (
    <div
      className="flex flex-col gap-5 rounded-2xl border border-white/15 bg-white/[0.03] p-4 sm:p-6"
      role="region"
      aria-roledescription="carousel"
      aria-label="Founder story videos"
    >
      <div role="tablist" aria-label="Choose a founder story" className="flex flex-wrap gap-2">
        {slides.map((slide, index) => {
          const selected = index === activeIndex
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              id={`founder-tab-${slide.id}`}
              aria-selected={selected}
              aria-controls="founder-slide-panel"
              onClick={() => goTo(index)}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 ${
                selected
                  ? "border-red-500 bg-red-600 text-white"
                  : "border-white/15 bg-white/[0.06] text-white/85 hover:border-red-400/60 hover:text-white"
              }`}
            >
              {slide.company}
            </button>
          )
        })}
      </div>

      <div
        id="founder-slide-panel"
        role="tabpanel"
        aria-labelledby={`founder-tab-${active.id}`}
        aria-live="polite"
        className="flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            <p className="text-xl font-semibold text-white">
              {active.company}
              <span className="font-normal text-white/65"> with {active.founder}</span>
            </p>
            <p className="text-sm leading-6 text-white/75">{active.descriptor}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
          {active.guideSlug ? (
            <InterviewPdfSheet slug={active.guideSlug} company={active.company} founder={active.founder} />
          ) : null}
          <a
            href={active.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-red-300 hover:text-red-200"
          >
            Open on X
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          </div>
        </div>

        <div key={active.id} data-theme="dark" className="founder-embed mx-auto w-full max-w-[550px]">
          {active.embed}
        </div>

        {active.guide ? <InterviewGuidePanel key={`guide-${active.id}`} guide={active.guide} company={active.company} /> : null}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          className="flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/90 transition-colors hover:border-red-400 hover:text-red-300"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Previous
        </button>
        <span className="text-sm text-white/65" aria-hidden="true">
          {activeIndex + 1} of {slides.length}
        </span>
        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          className="flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/90 transition-colors hover:border-red-400 hover:text-red-300"
        >
          Next
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
