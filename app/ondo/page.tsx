import type { Metadata } from "next"
import { CryptoCopywriting } from "@/components/crypto-copywriting"
import { VideoCampaigns } from "@/components/ondo/video-campaigns"
import { OndoHero } from "@/components/ondo/ondo-hero"
import { RetailLifecycle } from "@/components/ondo/retail-lifecycle"
import { Kraken360Launch } from "@/components/ondo/kraken-360-launch"
import { VoiceSystems } from "@/components/ondo/voice-systems"
import { FreeYourFiat } from "@/components/ondo/free-your-fiat"
import { WhyOndo } from "@/components/ondo/why-ondo"
import { RetailCopywriting } from "@/components/ondo/retail-copywriting"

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

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/15">
          <CryptoCopywriting />
        </div>

        <Kraken360Launch />

        <FreeYourFiat />

        <VideoCampaigns />

        <VoiceSystems />

        <RetailCopywriting />

        <RetailLifecycle />

        <WhyOndo />

        <footer className="mt-20 border-t border-white/15 pt-8 text-center">
          <p className="text-gray-300">© {footerYear} Kelly Reddington. All rights reserved.</p>
        </footer>
      </div>
    </main>
  )
}
