import type { Metadata } from "next"
import { CryptoCopywriting } from "@/components/crypto-copywriting"
import { VideoCampaigns } from "@/components/ondo/video-campaigns"
import { OndoHero } from "@/components/ondo/ondo-hero"
import { RetailLifecycle } from "@/components/ondo/retail-lifecycle"
import { Kraken360Launch } from "@/components/ondo/kraken-360-launch"
import { VoiceSystems } from "@/components/ondo/voice-systems"
import { JobBrief } from "@/components/ondo/job-brief"

export const metadata: Metadata = {
  title: "Copywriting for Ondo Finance | Kelly Reddington",
  description:
    "Copywriting work by Kelly Reddington across WisdomTree, Kraken, and Solana Foundation, prepared for the Ondo Finance Senior Copywriter role.",
  robots: {
    index: false,
    follow: false,
  },
}

const footerYear = new Date().getFullYear()

export default function OndoPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10 sm:py-10 lg:px-16">
        <header className="flex items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-[-0.03em] text-red-500">
            Kelly Reddington
          </a>
          <span className="rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1.5 text-[10px] font-medium tracking-[0.2em] text-red-300 uppercase">
            Senior Copywriter
          </span>
        </header>

        <OndoHero />

        <JobBrief
          className="mt-4"
          quotes={[
            "Break down complex ideas, such as tokenization, onchain settlement, and yield, into plain language with no filler or jargon.",
          ]}
        />

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/15">
          <CryptoCopywriting />
        </div>

        <Kraken360Launch />

        <VideoCampaigns />

        <VoiceSystems />

        <RetailLifecycle />

        <section id="why-ondo" aria-labelledby="why-ondo-heading" className="mt-16 border-t border-white/15 pt-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Why Ondo</p>
            <h2 id="why-ondo-heading" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              The work I&apos;ve been doing, at the place it matters most.
            </h2>
            <p className="mt-5 leading-8 text-white/85">
              [Placeholder] Why Ondo&apos;s mission to make institutional-grade assets accessible onchain is the natural
              next step after WisdomTree, Kraken, and Solana Foundation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:kreddington41@gmail.com"
                className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-500"
              >
                kreddington41@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/kellyreddington"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-red-400 hover:text-red-400"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-20 border-t border-white/15 pt-8 text-center">
          <p className="text-gray-300">© {footerYear} Kelly Reddington. All rights reserved.</p>
        </footer>
      </div>
    </main>
  )
}
