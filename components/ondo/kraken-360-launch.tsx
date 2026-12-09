import { Suspense } from "react"
import { Tweet } from "react-tweet"
import { JobBrief } from "@/components/ondo/job-brief"

const TWEET_ID = "2049881465811251663"

const narrative = [
  {
    beat: "Problem",
    body: "Everyone knows flatpack furniture: a box of parts, vague directions, and an evening of figuring it out yourself. Launching a startup feels the same.",
  },
  {
    beat: "Agitate",
    body: "The script leans into that frustration. Every founder recognizes the pile of pieces and the missing instructions, so the pain lands before the product shows up.",
  },
  {
    beat: "Solve",
    body: "Kraken 360 arrives as the structure the box never came with: one unified suite of services that makes the launch simple for founders.",
  },
]

const workflow = [
  {
    step: "Idea doc",
    tool: "Google Docs",
    body: "Defined the concept, the flatpack metaphor, and the psychological link between startup pain and something every founder already knows.",
  },
  {
    step: "Visual concepting",
    tool: "Midjourney",
    body: "Generated early frames to explore the look, mood, and creative direction before anything went to production.",
  },
  {
    step: "Rough storyboard",
    tool: "Figma",
    body: "Assembled the Midjourney frames into a sequenced storyboard so our agency animators could see the creative direction shot by shot.",
  },
  {
    step: "Script",
    tool: "Written by me",
    body: "Wrote the script with a cheeky edge: it never says it outright, but the smart move is clearly to let Kraken 360 handle the hard parts.",
  },
  {
    step: "Animation",
    tool: "Agency partners",
    body: "Handed off the script and storyboard to the animators and guided the final cut through to launch.",
  },
]

const disciplines = ["Concept", "Scriptwriting", "Creative direction", "Storyboarding", "Launch copy"]

function EmbedLoading() {
  return (
    <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sm text-white/60">
      Loading post...
    </div>
  )
}

export function Kraken360Launch() {
  return (
    <section id="kraken-360" aria-labelledby="kraken-360-heading" className="mt-16 border-t border-white/15 pt-10">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center">
        <div className="flex flex-col gap-8">
          <div>
            <JobBrief
              quotes={[
                "Develop campaign concepts and collaborate with designers and art directors to bring them to life, from first idea to launch.",
              ]}
            />
            <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Campaigns</p>
            <h2 id="kraken-360-heading" className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Kraken 360 launch
            </h2>
            <p className="mt-5 text-lg leading-8 text-pretty text-white">
              A startup is a flatpack box with no instructions. Kraken 360 is the structure that puts it together.
            </p>
            <p className="mt-4 leading-7 text-white/70">
              Launch video and copy for Kraken&apos;s unified suite of services for founders, built on a metaphor
              meant to be memorable both conceptually and visually.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">The concept</p>
            <dl className="mt-5 flex flex-col gap-5">
              {narrative.map((item) => (
                <div key={item.beat} className="flex flex-col gap-1.5">
                  <dt className="font-semibold text-white">{item.beat}</dt>
                  <dd className="leading-7 text-white/80">{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div
          className="dark w-full [&_.react-tweet-theme]:!my-0 [&_.react-tweet-theme]:!w-full [&_.react-tweet-theme]:!max-w-none"
          data-theme="dark"
        >
          <Suspense fallback={<EmbedLoading />}>
            <Tweet id={TWEET_ID} />
          </Suspense>
        </div>
      </div>

      <div className="mt-12">
        <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">Approach and workflow</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-balance">From idea doc to final cut</h3>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {workflow.map((item, index) => (
            <li key={item.step} className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/[0.04] p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-red-400" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-white/70">
                  {item.tool}
                </span>
              </div>
              <h4 className="font-semibold text-white">{item.step}</h4>
              <p className="text-sm leading-6 text-white/75">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8 flex flex-col gap-3">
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
    </section>
  )
}
