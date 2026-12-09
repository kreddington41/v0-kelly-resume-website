import { ChevronDown } from "lucide-react"
import type { InterviewGuide } from "@/components/ondo/interview-guides"

export function InterviewGuidePanel({ guide, company }: { guide: InterviewGuide; company: string }) {
  return (
    <details className="group rounded-xl border border-white/15 bg-black/40">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 [&::-webkit-details-marker]:hidden">
        <span className="flex flex-col gap-0.5">
          <span className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Interview guide</span>
          <span className="text-base font-medium text-white">
            {guide.questions.length} questions and response prompts for {company}
          </span>
        </span>
        <ChevronDown
          className="size-5 shrink-0 text-white/70 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="flex max-h-[36rem] flex-col gap-6 overflow-y-auto border-t border-white/10 px-5 py-5">
        <p className="text-sm leading-6 text-white/80">
          <span className="font-semibold text-white">Intro: </span>
          {guide.intro}
        </p>
        <ol className="flex flex-col gap-6">
          {guide.questions.map((item, index) => (
            <li key={item.title} className="flex gap-4">
              <span className="w-6 shrink-0 pt-0.5 font-mono text-sm text-red-400" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-sm leading-6 text-white/85">{item.question}</p>
                <ul className="flex flex-col gap-1.5 border-l border-red-500/40 pl-4" aria-label="Response prompts">
                  {item.prompts.map((prompt) => (
                    <li key={prompt} className="text-sm leading-6 text-white/65 italic">
                      {prompt}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </details>
  )
}
