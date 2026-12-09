import { ArrowUpRight } from "lucide-react"

const disciplines = ["Scripts & response prompts", "Product marketing", "Campaign concepting", "Creative direction"]

const videos = [
  {
    founder: "Paul Erlanger",
    company: "fomo",
    descriptor: "The trading app for the rest of us",
    href: "https://x.com/solana/status/2113299345449820362",
  },
  {
    founder: "Cheryl Chan",
    company: "Kamino",
    descriptor: "Onchain lending and liquidity",
    href: "https://x.com/solana/status/2117610248823345516",
  },
  {
    founder: "Keren Maimon & Ron Sade",
    company: "SolMate",
    descriptor: "Ecosystem builders on Solana",
    href: "https://x.com/solana/status/2120509347323351042",
  },
  {
    founder: "Armani",
    company: "Backpack",
    descriptor: "Exchange and wallet",
    href: "https://x.com/solana/status/2125591355401609527",
  },
  {
    founder: "Raags",
    company: "KAST",
    descriptor: "Stablecoin banking and cards",
    href: "https://x.com/solana/status/2127704271449674055",
  },
]

export function VideoCampaigns() {
  return (
    <section id="video-campaigns" aria-labelledby="video-campaigns-heading" className="mt-16 border-t border-white/15 pt-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(320px,1.1fr)] lg:items-start">
        <div>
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

        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">Published episodes</p>
          <ul className="flex flex-col gap-3">
            {videos.map((video) => (
              <li key={video.href}>
                <a
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 transition-colors hover:border-red-400/60 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-lg font-semibold text-white">
                      {video.company}
                      <span className="font-normal text-white/60"> with {video.founder}</span>
                    </span>
                    <span className="text-sm leading-6 text-white/75">{video.descriptor}</span>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-red-300 group-hover:text-red-200">
                    Watch on X
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
