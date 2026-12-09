import { JobBrief } from "@/components/ondo/job-brief"

const agents = [
  {
    name: "Phil",
    audience: "Institutional",
    source: "Kraken Institutional Messaging Guide",
    summary:
      "The single source of truth for all institutional content, codified into a Claude skill so the whole team could write from the same playbook.",
    enforces: [
      "Accuracy on products, terminology, and claims",
      "Consistent voice, style, and tone",
      "Preferred sentence and content structure",
    ],
  },
  {
    name: "Gloria",
    audience: "Consumer",
    source: "Kraken consumer app content guide",
    summary:
      "A content coach for the Kraken consumer app. Compliance aware first, with a personable, comedic tilt that keeps retail copy human.",
    enforces: [
      "Compliance-aware language and guardrails",
      "A personable voice that sounds like a person",
      "Humor that lands without overpromising",
    ],
  },
]

const workflow = [
  { step: "Guide", body: "Voice, style, and structure written down as the source of truth." },
  { step: "Skill", body: "The guide codified into a Claude skill and agent." },
  { step: "Output", body: "The team scales content without drifting off voice or off fact." },
]

export function VoiceSystems() {
  return (
    <section
      id="voice-ai-systems"
      aria-labelledby="voice-ai-systems-heading"
      className="mt-16 border-t border-white/15 pt-10"
    >
      <div className="flex max-w-3xl flex-col">
        <JobBrief
          quotes={[
            "Build and maintain Ondo's voice and tone guidelines, so every channel sounds consistently like us.",
            "Use AI tools thoughtfully to move faster without losing accuracy or voice.",
          ]}
        />
        <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Voice & AI systems</p>
        <h2
          id="voice-ai-systems-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Meet Phil and Gloria
        </h2>
        <p className="mt-5 text-lg leading-8 text-pretty text-white">
          Two Claude agents, each built on a Kraken content guide, so the team could scale output while keeping it
          accurate and consistent in voice.
        </p>
        <p className="mt-3 leading-7 text-white/75">
          I codified each guide into a Claude skill and named both agents after Modern Family characters.
        </p>
      </div>

      <ol className="mt-10 grid gap-4 sm:grid-cols-3" aria-label="How the system works">
        {workflow.map((item, index) => (
          <li key={item.step} className="flex flex-col gap-2 border-t border-red-500/50 pt-4">
            <p className="text-sm font-semibold text-white">
              <span className="text-red-400">{index + 1}.</span> {item.step}
            </p>
            <p className="text-sm leading-6 text-white/70">{item.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {agents.map((agent) => (
          <article
            key={agent.name}
            className="flex flex-col gap-5 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{agent.name}</h3>
              <span className="rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1 text-xs font-medium tracking-[0.14em] text-red-300 uppercase">
                {agent.audience}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">Built on</p>
              <p className="font-medium text-white">{agent.source}</p>
            </div>
            <p className="leading-7 text-white/85">{agent.summary}</p>
            <div className="flex flex-col gap-3 border-t border-white/10 pt-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">Keeps the team on</p>
              <ul className="flex flex-col gap-2">
                {agent.enforces.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-white/80">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
