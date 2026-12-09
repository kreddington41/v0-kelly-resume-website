import type { Metadata } from "next"
import { CryptoCopywriting } from "@/components/crypto-copywriting"
import { PlaceholderAsset, WorkSection } from "@/components/ondo/work-section"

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

const RESUME_URL =
  "https://www.canva.com/design/DAGCiqwnmWA/wOVV_p2Py1HdGIi7_5QI9w/view?utm_content=DAGCiqwnmWA&utm_campaign=designshare&utm_medium=embeds&utm_source=link"

const ecosystemPartners = ["Kamino", "Sunrise", "fomo", "Backpack", "Reap", "KAST", "BitGo"]

const specOutline = [
  {
    title: "What it is",
    body: "[Placeholder] One or two sentences that define the product with no jargon: a token that represents a share of a fund holding short-term U.S. Treasuries.",
  },
  {
    title: "How it works",
    body: "[Placeholder] The path from dollars to token: what backs it, how yield accrues, how minting and redemption work, and where it lives onchain.",
  },
  {
    title: "Who can access it",
    body: "[Placeholder] Eligibility in plain terms: investor qualifications, KYC requirements, and jurisdictions, written so nobody has to guess whether it applies to them.",
  },
  {
    title: "The risks",
    body: "[Placeholder] Stated up front rather than buried: interest rate, smart contract, liquidity, counterparty, and regulatory risk, each in one clear line.",
  },
]

export default function OndoPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#080808] text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_8%,rgba(220,38,38,0.2),transparent_32%),radial-gradient(circle_at_8%_55%,rgba(127,29,29,0.14),transparent_30%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />

      <div className="mx-auto w-full max-w-6xl px-6 py-8 sm:px-10 sm:py-10 lg:px-16">
        <header className="flex items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-[-0.03em] text-red-500">
            Kelly Reddington
          </a>
          <span className="rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1.5 text-[10px] font-medium tracking-[0.2em] text-red-300 uppercase">
            Senior Copywriter
          </span>
        </header>

        <section className="max-w-4xl py-8 sm:py-12">
          <div className="mb-8 flex items-center gap-3 text-xs font-medium tracking-[0.24em] text-red-300 uppercase">
            <span className="h-px w-10 bg-red-500" />
            Specifically created for Ondo Finance
          </div>
          <h1 className="max-w-3xl text-3xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl">
            Copy for a regulated asset manager, a Tier 1 exchange, and a blockchain foundation.
          </h1>
          <p className="mt-6 max-w-2xl leading-8 text-white/60 text-pretty">
            I&apos;ve written for WisdomTree, Kraken, and the Solana Foundation, which means I&apos;ve spent years at the
            exact intersection Ondo is building on: traditional finance moving onchain. Bringing real-world assets to
            everyone takes copy that is clear enough for retail, precise enough for institutions, and clean enough to
            clear compliance on the first pass.
          </p>
        </section>

        <WorkSection
          id="voice-ai-systems"
          label="Voice & AI systems"
          heading="Brand voice, codified into AI workflows"
          asset={
            <PlaceholderAsset
              title="Voice guidelines + Claude skill"
              note="Swap in a screenshot of the brand voice guidelines and the custom Claude skill or GPT workflow built from them."
            />
          }
        >
          <p>
            Defined brand voice guidelines and codified them into custom Claude skills and GPT workflows to scale output
            without losing accuracy.
          </p>
          <p className="border-l border-red-500/50 pl-5 text-sm leading-7 text-white/55">
            [Placeholder] A line on how the system kept terminology, disclosures, and tone consistent across writers and
            channels.
          </p>
        </WorkSection>

        <WorkSection
          id="product-ux-copy"
          label="Product & UX copy"
          heading="WisdomTree Prime and Connect"
          asset={
            <PlaceholderAsset
              title="In-app UX copy"
              note="Swap in screens of the retail and institutional flows in WisdomTree Prime and Connect."
            />
          }
        >
          <p>
            Developed product messaging pillars and wrote retail and institutional in-app UX copy for WisdomTree Prime
            and Connect, all cleared through legal &amp; compliance review.
          </p>
          <p className="border-l border-red-500/50 pl-5 text-sm leading-7 text-white/55">
            Below: the crypto-native rewrite of the WisdomTree Prime homepage, before and after.
          </p>
        </WorkSection>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
          <CryptoCopywriting />
        </div>

        <WorkSection
          id="campaigns-web"
          label="Campaigns & web"
          heading="Campaigns, demand gen, and full site overhauls"
          asset={
            <PlaceholderAsset
              title="Campaign + website work"
              note="Swap in campaign concepts, emails, demand gen ads, or the WisdomTree Prime and Kraken Institutional site redesigns."
            />
          }
        >
          <p>
            Collaborated with design teams on campaign concepts, emails, demand gen ads, and full website overhauls for
            WisdomTree Prime and Kraken Institutional.
          </p>
          <p className="border-l border-red-500/50 pl-5 text-sm leading-7 text-white/55">
            [Placeholder] A line on the brief, the audience, and what changed after launch.
          </p>
        </WorkSection>

        <WorkSection
          id="tokenization-storytelling"
          label="Tokenization storytelling"
          heading="Solana Foundation"
          asset={
            <PlaceholderAsset
              title="Editorial + video scripts"
              note="Swap in the tokenized equities editorial, Breakpoint messaging, or a partner video."
            />
          }
        >
          <p>
            Launch messaging, editorial storytelling for tokenized equities, quantum readiness, Breakpoint event
            messaging, and video scripts for ecosystem partners.
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Ecosystem partners">
            {ecosystemPartners.map((partner) => (
              <li
                key={partner}
                className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 text-sm leading-6 text-white/70"
              >
                {partner}
              </li>
            ))}
          </ul>
        </WorkSection>

        <section id="spec-piece" aria-labelledby="spec-piece-heading" className="mt-16 border-t border-white/10 pt-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Spec piece for Ondo</p>
            <h2 id="spec-piece-heading" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Tokenized Treasuries, explained in plain language
            </h2>
            <p className="mt-5 leading-8 text-white/60">
              [Placeholder] A short, plain-language explainer of one Ondo product, written for someone smart who has
              never heard the phrase &quot;real-world assets.&quot;
            </p>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {specOutline.map((item) => (
              <li key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/55">{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="why-ondo" aria-labelledby="why-ondo-heading" className="mt-16 border-t border-white/10 pt-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Why Ondo</p>
            <h2 id="why-ondo-heading" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              The work I&apos;ve been doing, at the place it matters most.
            </h2>
            <p className="mt-5 leading-8 text-white/60">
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
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:border-red-400 hover:text-red-400"
              >
                View resume
              </a>
              <a
                href="https://www.linkedin.com/in/kellyreddington"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:border-red-400 hover:text-red-400"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <footer className="mt-20 border-t border-white/10 pt-8 text-center">
          <p className="text-gray-400">© {footerYear} Kelly Reddington. All rights reserved.</p>
        </footer>
      </div>
    </main>
  )
}
