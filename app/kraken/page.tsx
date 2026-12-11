import type { Metadata } from "next"
import { KrakenHero } from "@/components/kraken/kraken-hero"
import { PositioningShift } from "@/components/kraken/positioning-shift"
import { StrategyPillars } from "@/components/kraken/strategy-pillars"
import { PageArchitecture } from "@/components/kraken/page-architecture"
import { PageShowcase } from "@/components/kraken/page-showcase"

export const metadata: Metadata = {
  title: "Kraken Institutional Web Overhaul | Kelly Reddington",
  description:
    "Case study: how Kelly Reddington rewrote the copy, information architecture, and layout of Kraken Institutional, repositioning a crypto-native brand as a trusted authority for hedge funds, asset managers, and protocols.",
  alternates: { canonical: "/kraken" },
  openGraph: {
    title: "Kraken Institutional Web Overhaul | Kelly Reddington",
    description:
      "Repositioning a crypto-native brand for institutional capital through ICP-specific landing pages built on trust, transparency, and operational efficiency.",
    url: "/kraken",
  },
}

const footerYear = new Date().getFullYear()

export default function KrakenPage() {
  return (
    <main className="min-h-screen bg-[#0b0912] text-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10 sm:py-10 lg:px-16">
        <header className="flex items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-[-0.03em] text-white">
            Kelly Reddington
          </a>
          <a
            href="/#kraken-institutional"
            className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-violet-400/60 hover:text-white"
          >
            Back to portfolio
          </a>
        </header>

        <KrakenHero />
        <PositioningShift />
        <StrategyPillars />
        <PageArchitecture />
        <PageShowcase />

        <footer className="mt-24 flex flex-col gap-4 border-t border-white/10 pt-8">
          <p className="max-w-3xl text-sm leading-6 text-white/50">
            Pages shown as published on kraken.com. Where a page has since changed, it is rebuilt from an Internet
            Archive snapshot, noted under each capture. Kraken and all page content are the property of Payward, Inc. and are shown here for portfolio
            purposes only.
          </p>
          <p className="text-sm text-white/50">© {footerYear} Kelly Reddington. All rights reserved.</p>
        </footer>
      </div>
    </main>
  )
}
