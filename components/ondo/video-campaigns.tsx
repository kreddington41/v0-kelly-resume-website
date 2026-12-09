import { Suspense } from "react"
import { Tweet } from "react-tweet"
import { FounderSlideshow, type FounderSlide } from "@/components/ondo/founder-slideshow"
import { interviewGuides } from "@/components/ondo/interview-guides"
import { JobBrief } from "@/components/ondo/job-brief"

const disciplines = ["Scripts & response prompts", "Product marketing", "Campaign concepting", "Creative direction"]

const campaignBrief = [
  {
    label: "Objective",
    body: "Tell two brand stories at once: Solana as the place to build, and the builders themselves. Founders get a platform to grow their audience, share their wins, and show the people behind the product.",
  },
  {
    label: "Format",
    body: "Made for the feed first. Each episode is a social-native asset, cut to hold attention in a scroll and to feel like a real person talking rather than a polished brand spot.",
  },
  {
    label: "Creative approach",
    body: "A personal sit-down interview with soft lighting and close camera placement, so it feels like an intimate coffee chat. The viewer sits in the room as part of the conversation rather than an audience to it. Future-conscious, but grounded in real-world building.",
  },
  {
    label: "Why it matters",
    body: "Authenticity is what earns attention and trust. The questions, response prompts, lighting, and framing all had to work toward the same feeling, and that kind of detail is part of the copywriter's job.",
  },
  {
    label: "Production",
    body: "Filmed over two days in a rented studio ahead of Breakpoint, about an hour per interview. More episodes are still moving through editing and approvals.",
  },
]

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
    guideSlug: video.company.toLowerCase(),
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
          <JobBrief
            quotes={["A high level of craft in all facets of your writing, from in-product to short and long-form scripts."]}
          />
          <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Video campaigns</p>
          <h2 id="video-campaigns-heading" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Solana ecosystem founder stories
          </h2>
          <p className="mt-5 max-w-xl leading-8 text-white/85">
            Social-native video assets built with Solana Foundation&apos;s production team to humanize the builders on
            Solana and show them as they really are.
          </p>
          <dl className="mt-6 flex max-w-xl flex-col gap-5 border-t border-white/15 pt-6">
            {campaignBrief.map((item) => (
              <div key={item.label} className="flex flex-col gap-1.5">
                <dt className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">{item.label}</dt>
                <dd className="leading-7 text-white/85">{item.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex max-w-xl flex-col gap-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">My role</p>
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
