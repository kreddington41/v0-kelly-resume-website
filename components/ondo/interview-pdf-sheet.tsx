"use client"

import { FileText } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

const pageCounts: Record<string, number> = {
  fomo: 4,
  backpack: 3,
  kamino: 3,
  kast: 3,
  solmate: 4,
}

export function InterviewPdfSheet({ slug, company, founder }: { slug: string; company: string; founder: string }) {
  const pages = Array.from({ length: pageCounts[slug] ?? 0 }, (_, i) => `/interview-guides/${slug}-${i + 1}.png`)

  if (pages.length === 0) return null

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-red-500/60 bg-red-600/10 px-3 py-1.5 text-sm font-medium text-red-200 transition-colors hover:bg-red-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
        >
          <FileText className="size-4" aria-hidden="true" />
          View full interview guide
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full gap-0 border-white/15 bg-neutral-950 text-white sm:max-w-3xl [&>button]:text-white"
      >
        <SheetHeader className="border-b border-white/10 pr-12">
          <SheetTitle className="text-white">{company} interview guide</SheetTitle>
          <SheetDescription className="text-white/70">
            Questions and response prompts prepared for {founder}
          </SheetDescription>
        </SheetHeader>
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-neutral-900 p-4">
          {pages.map((src, i) => (
            <img
              key={src}
              src={src || "/placeholder.svg"}
              alt={`${company} interview guide, page ${i + 1} of ${pages.length}`}
              loading={i === 0 ? "eager" : "lazy"}
              className="h-auto w-full rounded-sm shadow-lg"
            />
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}
