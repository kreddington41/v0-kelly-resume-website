type JobBriefProps = {
  quotes: string[]
  className?: string
}

export function JobBrief({ quotes, className = "mb-6" }: JobBriefProps) {
  return (
    <figure className={`flex max-w-3xl gap-3 ${className}`}>
      <span aria-hidden="true" className="mt-1 w-px shrink-0 self-stretch bg-red-500/60" />
      <div className="flex flex-col gap-1">
        <figcaption className="text-[10px] font-medium tracking-[0.2em] text-white/45 uppercase">
          From the Ondo brief
        </figcaption>
        {quotes.map((quote) => (
          <blockquote key={quote} className="text-sm leading-6 text-pretty text-white/70">
            &ldquo;{quote}&rdquo;
          </blockquote>
        ))}
      </div>
    </figure>
  )
}
