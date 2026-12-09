import { ChevronDown, FileText } from "lucide-react"

const pageCounts: Record<string, number> = {
  fomo: 4,
  backpack: 3,
  kamino: 3,
  kast: 3,
  solmate: 4,
}

export function InterviewGuidePanel({ slug, company, founder }: { slug: string; company: string; founder: string }) {
  const pages = Array.from({ length: pageCounts[slug] ?? 0 }, (_, i) => `/interview-guides/${slug}-${i + 1}.png`)

  if (pages.length === 0) return null

  return (
    <details className="group rounded-xl border border-red-500/50 bg-red-950/30 transition-colors open:bg-black/40">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 transition-colors hover:bg-red-600/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-600 text-white">
            <FileText className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-base font-semibold text-white">View full interview prompt doc</span>
            <span className="text-sm text-white/75">
              Questions and response prompts prepared for {founder}
            </span>
          </span>
        </span>
        <ChevronDown
          className="size-5 shrink-0 text-white/80 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="flex max-h-[48rem] flex-col gap-4 overflow-y-auto border-t border-white/10 bg-neutral-900 p-4">
        {pages.map((src, i) => (
          <img
            key={src}
            src={src || "/placeholder.svg"}
            alt={`${company} interview prompt doc, page ${i + 1} of ${pages.length}`}
            loading="lazy"
            className="h-auto w-full rounded-sm shadow-lg"
          />
        ))}
      </div>
    </details>
  )
}
