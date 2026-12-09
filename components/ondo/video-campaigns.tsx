import { Suspense } from "react"
import { Tweet } from "react-tweet"
import { FounderSlideshow, type FounderSlide } from "@/components/ondo/founder-slideshow"
import { interviewGuides } from "@/components/ondo/interview-guides"

const disciplines = ["Scripts & response prompts", "Product marketing", "Campaign concepting", "Creative direction"]

const videos = [
  {
    id: "2113299345449820362",
    founder: "Paul Erlanger",
    company: "fomo",
    descriptor: "The trading app for the rest of us",
  },
  {
    id: "2125591355401609527",
    founder: "Armani",
    company: "Backpack",
    descriptor: "Exchange and wallet",
  },
  {
    id: "2117610248823345516",
    founder: "Cheryl Chan",
    company: "Kamino",
    descriptor: "Onchain lending and liquidity",
  },
  {
    id: "2127704271449674055",
    founder: "Raags",
    company: "KAST",
    descriptor: "Stablecoin banking and cards",
  },
  {
    id: "2120509347323351042",
    founder: "Keren Maimon & Ron Sade",
    company: "SolMate",
    descriptor: "Ecosystem builders on Solana",
  },
]

function EmbedLoading() {
  return (
    <div className="flex aspect-[4/5] w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sm text-white/60">
      Loading post...
    </div>
  )
}

export function VideoCampaigns() {
  const slides: FounderSlide[] = videos.map((video) => ({
    ...video,
    href: `https://x.com/solana/status/${video.id}`,
    guide: interviewGuides[video.company.toLowerCase()],
    pdf: `/interview-guides/${video.company.toLowerCase()}.pdf`,
    embed: (
      <Suspense fallback={<EmbedLoading />}>
        <Tweet id={video.id} />
      </Suspense>
    ),
  }))

  return (
    <section id="video-campaigns" aria-labelledby="video-campaigns-heading" className="mt-16 border-t border-white/15 pt-10">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
        <div className="lg:sticky lg:top-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Video campaigns</p>
          <h2 id="video-campaigns-heading" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Solana ecosystem founder stories
          </h2>
          <div className="mt-5 flex max-w-xl flex-col gap-4 leading-8 text-white/85">
            <p>
              Worked with video production teams on Solana Foundation ecosystem videos that tell two brand stories at
              once: Solana as the place to build, and the builders themselves. Founders get a platform to grow their
              audience, share their wins, and show the people behind the product.
            </p>
            <p>
              The brief was future-conscious, but grounded in real-world building. Camera placement puts the viewer in
              the room with the founders, as part of the conversation rather than an audience to it.
            </p>
            <p className="border-l border-red-500/50 pl-5 text-sm leading-7 text-white/75">
              Filmed over two days in a rented studio ahead of Breakpoint, about an hour per interview. More episodes
              are still moving through editing and approvals.
            </p>
            <ul className="flex flex-wrap gap-2" aria-label="My role">
              {disciplines.map((discipline) => (
                <li
                  key={discipline}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-sm leading-6 text-white/90"
                >
                  {discipline}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <FounderSlideshow slides={slides} />
      </div>
    </section>
  )
}
