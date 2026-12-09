"use client"

import { ArrowUpRight, FileText } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

export function InterviewPdfSheet({ pdf, company, founder }: { pdf: string; company: string; founder: string }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-red-500/60 bg-red-600/10 px-3 py-1.5 text-sm font-medium text-red-200 transition-colors hover:bg-red-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
        >
          <FileText className="size-4" aria-hidden="true" />
          View full interview guide (PDF)
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full gap-0 border-white/15 bg-neutral-950 text-white sm:max-w-3xl [&>button]:text-white"
      >
        <SheetHeader className="border-b border-white/10 pr-12">
          <SheetTitle className="text-white">{company} interview guide</SheetTitle>
          <SheetDescription className="flex flex-wrap items-center justify-between gap-2 text-white/70">
            <span>Questions and response prompts prepared for {founder}</span>
            <a
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 font-medium text-red-300 hover:text-red-200"
            >
              Open in new tab
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </SheetDescription>
        </SheetHeader>
        <iframe
          src={`${pdf}#view=FitH`}
          title={`${company} interview guide PDF`}
          className="min-h-0 w-full flex-1 bg-white"
        />
      </SheetContent>
    </Sheet>
  )
}
