import { JobBrief } from "@/components/ondo/job-brief"

const primaryWork = [
  {
    kicker: "Written by me for retail investors",
    title: "App Store listings",
    body: "App Store and Google Play listings that explain a regulated product to a retail investor in a few hundred characters. I owned the copy, metadata, and keyword strategy, which reached #1 rankings for multiple target keywords, and A/B tested messaging to lift installs.",
  },
  {
    kicker: "Written by me for retail investors",
    title: "App Store image copy",
    body: "The headlines and supporting lines on every screenshot. Each frame had a few words to land one benefit, from onchain gold to sending across chains, for someone scrolling past at a glance.",
  },
]

const supportingWork = [
  {
    label: "In-app",
    body: "Onboarding, feature education, and in-app prompts that moved new users from download to funded account.",
  },
  {
    label: "Push notifications",
    body: "Alerts for new asset listings, feature launches, and timely prompts: one line on a lock screen that had to be accurate, compliant, and worth the tap.",
  },
  {
    label: "Compliance",
    body: "Every word cleared legal and compliance review. Character limits, disclosures, and FINRA and SEC guardrails were part of the brief.",
  },
]

const disciplines = ["ASO & metadata", "Screenshot copy", "In-app UX copy", "Push notifications", "A/B testing"]

const storeAssets = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qIpcIRFnljbiXBdLmcFFZECC2y1I0B.png",
    alt: "WisdomTree Prime App Store screenshots: Bitcoin rewards offer, portfolio dashboard, cross-chain transfers, and digital asset access",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7Iu85APeD1QWR8Rc4WhookCKMtpgvm.png",
    alt: "WisdomTree Prime App Store screenshots: onchain gold, paycheck conversion, account security setup, and the updated interface",
  },
]

export function RetailLifecycle() {
  return (
    <section
      id="retail-lifecycle"
      aria-labelledby="retail-lifecycle-heading"
      className="mt-16 border-t border-white/15 pt-10"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
        <div className="flex flex-col lg:sticky lg:top-10">
          <JobBrief
            quotes={[
              "Write customer-facing and retail messaging that clearly explains what a product is, how it works, who can access it, and what the risks are.",
              "Work closely with legal and compliance to keep every claim accurate and within regulatory guidelines.",
            ]}
          />
          <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Retail App Store copy</p>
          <h2
            id="retail-lifecycle-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            WisdomTree Prime
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-pretty text-white">
            A retail app providing access to regulated open-ended mutual funds in a tokenized format.
          </p>
          <p className="mt-3 max-w-xl leading-7 text-white/75">
            I wrote the words a retail investor saw first, from the store listing to the screenshots that sold the
            download.
          </p>

          <div className="mt-8 flex max-w-xl flex-col gap-6">
            {primaryWork.map((item) => (
              <article key={item.title} className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/[0.04] p-6">
                <p className="text-xs font-semibold tracking-[0.18em] text-red-400 uppercase">{item.kicker}</p>
                <h3 className="text-xl font-semibold tracking-tight text-white">{item.title}</h3>
                <p className="leading-7 text-white/85">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex max-w-xl flex-col gap-4 border-t border-white/15 pt-6">
            <p className="text-sm font-medium text-white/60">Beyond the store</p>
            <dl className="flex flex-col gap-4">
              {supportingWork.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <dt className="text-sm font-semibold text-white">{item.label}</dt>
                  <dd className="text-sm leading-6 text-white/70">{item.body}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-2 flex flex-wrap gap-2" aria-label="My role">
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

        <div className="flex flex-col gap-6">
          {storeAssets.map((asset) => (
            <a
              key={asset.src}
              href={asset.src}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-2xl border border-white/15 transition-colors hover:border-red-400/60"
            >
              <img src={asset.src} alt={asset.alt} className="h-auto w-full" />
            </a>
          ))}
          <div className="flex flex-wrap gap-3">
            <a
              href="https://apps.apple.com/us/app/wisdomtree-prime/id1620597330"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-red-400 hover:text-red-400"
            >
              View on the App Store
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.wisdomtree.wtprime"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white/90 transition-colors hover:border-red-400 hover:text-red-400"
            >
              View on Google Play
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
