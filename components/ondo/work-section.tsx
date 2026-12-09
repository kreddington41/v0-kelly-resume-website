import type { ReactNode } from "react"
import { JobBrief } from "@/components/ondo/job-brief"

type WorkSectionProps = {
  id: string
  label: string
  heading: string
  children: ReactNode
  asset?: ReactNode
  brief?: string[]
}

export function WorkSection({ id, label, heading, children, asset, brief }: WorkSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mt-16 border-t border-white/15 pt-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,1.1fr)] lg:items-start">
        <div>
          {brief ? <JobBrief quotes={brief} /> : null}
          <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">{label}</p>
          <h2 id={`${id}-heading`} className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {heading}
          </h2>
          <div className="mt-5 flex max-w-xl flex-col gap-4 leading-8 text-white/85">{children}</div>
        </div>
        {asset}
      </div>
    </section>
  )
}

type PlaceholderAssetProps = {
  title: string
  note: string
  aspect?: "video" | "square" | "tall"
}

const aspectClasses = {
  video: "aspect-video",
  square: "aspect-square",
  tall: "aspect-[4/5]",
}

export function PlaceholderAsset({ title, note, aspect = "video" }: PlaceholderAssetProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${title}`}
      className={`flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-red-400/30 bg-white/[0.06] p-6 text-center ${aspectClasses[aspect]}`}
    >
      <span className="rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-red-300 uppercase">
        Asset placeholder
      </span>
      <p className="mt-2 text-lg font-semibold text-white/90">{title}</p>
      <p className="max-w-sm text-sm leading-6 text-white/75">{note}</p>
    </div>
  )
}
