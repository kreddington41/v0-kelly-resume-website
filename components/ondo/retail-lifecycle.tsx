const lifecycle = [
  {
    label: "Discovery",
    body: "App Store and Google Play listings that explain a regulated product to a retail investor in a few hundred characters. I owned the copy, metadata, and keyword strategy, which reached #1 rankings for multiple target keywords, and A/B tested screenshots and messaging to lift installs.",
  },
  {
    label: "In-app",
    body: "Onboarding, feature education, and in-app prompts that moved new users from download to funded account. Each screen had one job: make the next step obvious and keep the user confident they understood what they were doing.",
  },
  {
    label: "Push & lifecycle",
    body: "Push notifications for new asset listings, feature launches, and timely prompts. That meant a single line, read at a glance on a lock screen, that had to be accurate, compliant, and worth the tap.",
  },
  {
    label: "Compliance",
    body: "Every word cleared legal and compliance review. Character limits, required disclosures, and FINRA and SEC guardrails were part of the brief, not an obstacle to it.",
  },
]

const disciplines = ["ASO & metadata", "In-app UX copy", "Push notifications", "A/B testing"]

const storeAssets = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7Iu85APeD1QWR8Rc4WhookCKMtpgvm.png",
    alt: "WisdomTree Prime App Store screenshots: onchain gold, paycheck conversion, account security setup, and the updated interface",
    caption: "Current App Store creative",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qIpcIRFnljbiXBdLmcFFZECC2y1I0B.png",
    alt: "Earlier WisdomTree Prime App Store screenshots: Bitcoin rewards offer, portfolio dashboard, cross-chain transfers, and digital asset access",
    caption: "Earlier App Store creative",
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
        <div className="lg:sticky lg:top-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">Retail lifecycle copy</p>
          <h2
            id="retail-lifecycle-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            WisdomTree Prime, from the App Store to the lock screen
          </h2>
          <p className="mt-5 max-w-xl leading-8 text-white/85">
            A regulated retail app offering tokenized funds, onchain gold, and crypto. I wrote the copy at every point
            a retail investor met the product, from the first search result to the push notification that brought
            them back.
          </p>
          <dl className="mt-6 flex max-w-xl flex-col gap-5 border-t border-white/15 pt-6">
            {lifecycle.map((item) => (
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

        <div className="flex flex-col gap-6">
          {storeAssets.map((asset) => (
            <figure key={asset.src} className="flex flex-col gap-3">
              <a
                href={asset.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-2xl border border-white/15 transition-colors hover:border-red-400/60"
              >
                <img src={asset.src || "/placeholder.svg"} alt={asset.alt} className="h-auto w-full" />
              </a>
              <figcaption className="text-sm leading-6 text-white/70">{asset.caption}</figcaption>
            </figure>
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
