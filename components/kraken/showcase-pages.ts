export type ShowcaseVideo = {
  sources: { src: string; type: string }[]
  poster: string
  label: string
  left: number
  top: number
  width: number
  aspectRatio: string
  radius: number
  fit: "contain" | "fill" | "cover"
  position?: string
  blend?: "screen"
  background?: string
}

export type ShowcaseTestimonial = {
  src: string
  title: string
  description: string
  left: number
  top: number
  width: number
  aspectRatio: string
  radius: number
}

export type ShowcasePage = {
  id: string
  label: string
  url: string
  image: { base: string; width: number; height: number; alt: string }
  video?: ShowcaseVideo
  secondaryVideo?: ShowcaseVideo
  testimonial?: ShowcaseTestimonial
  source: { label: string; href: string; note: string }
  icp: string
  concern: string
  headline: string
  decisions: string[]
}

export type ShowcaseGroup = {
  label: string
  pages: ShowcasePage[]
}

const cdn = "https://assets-cms.kraken.com/files/51n36hrp/facade"
const local = "/kraken/institutional"

const archived = (date: string, href: string) => ({
  label: "Internet Archive snapshot",
  href,
  note: `Archived ${date}, 2026`,
})

const live = (path: string) => ({
  label: "View live page",
  href: `https://www.kraken.com/institutions${path}`,
  note: "Captured from the live page, December 2026",
})

const capture = (base: string, height: number, title: string) => ({
  base,
  width: 1440,
  height,
  alt: `Full-page capture of the Kraken Institutional page: ${title}`,
})

export const showcaseGroups: ShowcaseGroup[] = [
  {
    label: "Hub & products",
    pages: [
      {
        id: "institutions",
        label: "Institutions hub",
        url: "kraken.com/institutions",
        image: capture("kraken-institutions", 6669, "Powering secure access to crypto markets since 2011"),
        video: {
          sources: [
            { src: `${local}/kraken-prime-loop.webm`, type: "video/webm" },
            { src: `${cdn}/f7464e775b84fd78f5ded8d8e9a16b74f4040344.webm`, type: "video/webm" },
          ],
          poster: `${local}/kraken-institutions-video-poster.jpg`,
          label: "Kraken Prime animation in the hub offerings card",
          left: 11.8056,
          top: 20.7228,
          width: 76.3889,
          aspectRatio: "1100 / 380",
          radius: 0,
          fit: "cover",
          position: "center top",
          blend: "screen",
        },
        source: archived(
          "July 4",
          "https://web.archive.org/web/20260704164149/https://www.kraken.com/institutions",
        ),
        icp: "Any institution arriving at Kraken for the first time, before it knows which product or page is for it.",
        concern: "Whether Kraken is a serious institutional counterparty or a retail exchange with an enterprise tab.",
        headline: "Powering secure access to crypto markets since 2011",
        decisions: [
          "The headline leads with a date. \u201CSince 2011\u201D frames crypto-native history as a track record before any product is named.",
          "The hub routes rather than sells: Prime gets the hero card, with Exchange and OTC beside it, so every visitor finds a door in the first scroll.",
          "A proof band of 14+ years, 99.9% uptime, 550+ assets, and 24/7 coverage puts verifiable numbers where adjectives used to be.",
          "Kraken 360 and CF Benchmarks sit on the hub as their own moments, signalling breadth beyond trading.",
        ],
      },
      /* Hidden for now: a pre-existing page Kelly did not write. Kept to possibly return as a "before" example.
      {
        id: "exchange",
        label: "Exchange",
        url: "kraken.com/institutions/exchange",
        image: capture("kraken-exchange", 5282, "Institutional trading"),
        source: live("/exchange"),
        icp: "Trading desks and firms that want direct, programmatic access to Kraken spot and futures markets.",
        concern: "Liquidity depth, connectivity, and whether the venue meets their security and compliance bar.",
        headline: "Institutional trading",
        decisions: [
          "A two-word headline. For this buyer the product is the pitch, and the subhead carries the three proof points: liquidity, latency, compliance.",
          "\u201CTrade via API\u201D sits under the hero, telling a technical buyer how they connect before telling them anything else.",
          "Spot and futures each get a plain-English promise, \u201CAccess the crypto market\u201D and \u201CManage risk, invest on your own terms,\u201D rather than product jargon.",
        ],
      },
      */
      {
        id: "prime",
        label: "Prime",
        url: "kraken.com/institutions/prime",
        image: capture("kraken-prime", 6659, "Turnkey access to trading, custody and financing"),
        video: {
          sources: [
            { src: `${local}/kraken-prime-loop.webm`, type: "video/webm" },
            { src: `${cdn}/f7464e775b84fd78f5ded8d8e9a16b74f4040344.webm`, type: "video/webm" },
          ],
          poster: `${local}/kraken-prime-video-poster.jpg`,
          label: "Kraken Prime animated hero",
          left: 11.8056,
          top: 7.2086,
          width: 76.3889,
          aspectRatio: "1100 / 544",
          radius: 2.2222,
          fit: "fill",
        },
        secondaryVideo: {
          sources: [
            { src: `${local}/kraken-prime-features.webm`, type: "video/webm" },
            { src: `${cdn}/1822f4280e957742997c6553ab0e2d0d18705979.webm`, type: "video/webm" },
          ],
          poster: `${local}/kraken-prime-features-poster.jpg`,
          label: "Kraken Prime badge animating into its five features",
          left: 25,
          top: 15.7104,
          width: 50,
          aspectRatio: "2348 / 1160",
          radius: 0,
          fit: "contain",
          background: "#0c0612",
        },
        source: live("/prime"),
        icp: "Funds and allocators who want execution, custody, and financing from a single prime relationship.",
        concern: "Fragmentation: separate counterparties for trading, holding, and borrowing mean more risk and more reconciliation.",
        headline: "Turnkey access to trading, custody and financing",
        decisions: [
          "\u201CTurnkey\u201D is the whole argument. The subhead spells it out: trading, custody, and financing, all through one platform.",
          "Three chips in the hero, Prime Execution, Custody, and Financing, act as a table of contents for the page below.",
          "Each section takes a short, institutional promise: \u201CPremier execution,\u201D \u201CIntegrated custody,\u201D \u201CCustomizable earnings,\u201D and financing to \u201Cmaximize capital efficiency.\u201D",
        ],
      },
      {
        id: "custody",
        label: "Custody",
        url: "kraken.com/institutions/custody",
        image: capture("kraken-custody", 6113, "Trusted crypto custody"),
        video: {
          sources: [{ src: `${cdn}/c944ceb9971f33d1e76f49f306f3b980036e3cb1.mp4`, type: "video/mp4" }],
          poster: `${local}/kraken-custody-video-poster.jpg`,
          label: "Kraken Custody product film",
          left: 15.9722,
          top: 9.422,
          width: 68.0556,
          aspectRatio: "980 / 551.469",
          radius: 1.3889,
          fit: "contain",
        },
        source: archived(
          "July 12",
          "https://web.archive.org/web/20260712113346/https://www.kraken.com/institutions/custody",
        ),
        icp: "Institutions that need to hold digital assets under governance their auditors and boards will accept.",
        concern: "Segregation, key security, and who can move assets, plus the fear that safety means giving up yield and liquidity.",
        headline: "Trusted crypto custody",
        decisions: [
          "The subhead is a due-diligence checklist: segregated, bankruptcy-remote, and verifiable onchain.",
          "\u201CQualified digital asset custody, with a difference\u201D shows quorum approvals and role-based permissions in the product UI, so governance is seen, not claimed.",
          "\u201CEarn rewards without giving up control\u201D answers the objection that custody means idle assets.",
          "\u201CRegulated custody without compromise\u201D names the entities, Kraken Financial as a Wyoming-chartered SPDI and a MiCA-licensed EU entity.",
        ],
      },
      {
        id: "otc",
        label: "OTC",
        url: "kraken.com/institutions/otc",
        image: capture("kraken-otc", 7437, "Private, relationship-driven execution for large trades"),
        video: {
          sources: [{ src: `${cdn}/1015770b9790ae53a99cee6c323a15a87d127978.mp4`, type: "video/mp4" }],
          poster: `${local}/kraken-otc-video-poster.jpg`,
          label: "Kraken OTC product film",
          left: 21.3194,
          top: 8.1352,
          width: 57.3611,
          aspectRatio: "826 / 464.812",
          radius: 1.3889,
          fit: "contain",
        },
        testimonial: {
          src: `${cdn}/5ce3c0c1bae70aa72c587d5a4158effa81ee1d35.mp4`,
          title: "Kraken x Bitmine",
          description: "Tom Lee, Chairman of Bitmine, on trading with the Kraken OTC desk.",
          left: 6.5278,
          top: 36.888,
          width: 42.7778,
          aspectRatio: "616 / 346",
          radius: 0.5556,
        },
        source: live("/otc"),
        icp: "High-net-worth individuals and institutions moving size that should not touch a public order book.",
        concern: "Slippage, discretion, and having a real person accountable for the trade.",
        headline: "Private, relationship-driven execution for large trades",
        decisions: [
          "\u201CRelationship-driven\u201D sets OTC apart from the self-serve exchange. This page sells people as much as the platform.",
          "\u201CExecute on your terms\u201D offers two paths side by side, a self-serve RFQ portal or chat with the desk, so the buyer picks how they work.",
          "Social proof comes from a client, not Kraken: Bitmine\u2019s chairman on competitive quotes and \u201Ca single point of contact.\u201D",
        ],
      },
    ],
  },
  {
    label: "Audiences",
    pages: [
      {
        id: "hedge-funds",
        label: "Hedge Funds",
        url: "kraken.com/institutions/hedge-funds",
        image: capture("kraken-hedge-funds", 4342, "Trading infrastructure trusted by hedge funds worldwide"),
        source: archived(
          "July 17",
          "https://web.archive.org/web/20260717162441/https://www.kraken.com/institutions/hedge-funds",
        ),
        icp: "Hedge funds and trading firms running complex, multi-venue strategies.",
        concern: "Execution quality, counterparty risk, and whether the infrastructure holds up under load.",
        headline: "Trading infrastructure trusted by hedge funds worldwide",
        decisions: [
          "Led with \u201Cinfrastructure,\u201D not \u201Cexchange,\u201D so Kraken reads as something a fund builds on.",
          "\u201CBuilt for performance\u201D swaps adjectives for figures a CTO can check: 2.5ms round-trip latency, 99.9% uptime, over a million requests per minute.",
          "Custody uses the language of risk committees: qualified custodian, fully segregated, bankruptcy-remote, independent audit standards.",
          "The workflows section speaks to operations: subaccounts per strategy, FIX 4.4 connectivity, and L3 data for backtesting.",
        ],
      },
      {
        id: "asset-managers",
        label: "Asset Managers",
        url: "kraken.com/institutions/asset-managers",
        image: capture("kraken-asset-managers", 4452, "Where asset managers maximize capital efficiency"),
        source: archived(
          "June 20",
          "https://web.archive.org/web/20260620100024/https://www.kraken.com/institutions/asset-managers",
        ),
        icp: "Asset managers and allocators entering or scaling in digital assets.",
        concern: "Regulatory comfort, vendor consolidation, and the reputational risk of a crypto counterparty.",
        headline: "Where asset managers maximize capital efficiency",
        decisions: [
          "The subhead promises \u201Ca single, regulated access point\u201D to custody, execution, and staking. Consolidation is the efficiency story.",
          "Credibility comes before product: CF Benchmarks, a Kraken company, is named as the index provider for BlackRock, NYDIG, and WisdomTree.",
          "\u201COver a decade supporting institutions\u201D turns crypto-native roots into experience rather than risk.",
          "Market data is framed as \u201Ctransparent, granular\u201D and tied to portfolio modeling, pricing, and research, which is how this buyer works.",
        ],
      },
      /* Hidden for now: a pre-existing page Kelly did not write. Kept to possibly return as a "before" example.
      {
        id: "banks",
        label: "Banks & Brokers",
        url: "kraken.com/institutions/banks",
        image: capture("kraken-banks", 5125, "Banks, Brokers & Partners"),
        source: live("/banks"),
        icp: "Banks, brokers, fintechs, payment providers, and wealth managers that want to offer crypto to their own clients.",
        concern: "Losing client flows to crypto-native competitors versus the regulatory and operational burden of building it themselves.",
        headline: "Banks, Brokers & Partners",
        decisions: [
          "\u201CYour clients are ready for crypto\u2014are you?\u201D puts the competitive risk on the bank\u2019s side of the table.",
          "Two case studies, bunq and a leading French bank, carry the proof. Regulated peers who already launched are the strongest argument for this buyer.",
          "The page uses a lighter, white-background treatment that reads closer to traditional financial services than the rest of the suite.",
          "Kraken Embed and Crypto-as-a-Service are positioned as \u201Cwithout the regulatory hurdles or operational headaches.\u201D",
        ],
      },
      */
      {
        id: "corporations",
        label: "Corporations",
        url: "kraken.com/institutions/corporations",
        image: capture("kraken-corporations", 3717, "The trusted crypto partner for corporate treasury and finance teams"),
        source: archived(
          "July 17",
          "https://web.archive.org/web/20260717154410/https://www.kraken.com/institutions/corporations",
        ),
        icp: "Corporate treasury and finance teams, including digital asset treasury companies, holding crypto on the balance sheet.",
        concern: "Governance and reporting a CFO and auditor can sign off on.",
        headline: "The trusted crypto partner for corporate treasury and finance teams",
        decisions: [
          "The headline names the department, treasury and finance, not the company. That is who signs the contract.",
          "\u201COperational control\u201D leads with subaccounts, permissioning, and comprehensive reporting \u201Cdesigned for corporate governance.\u201D",
          "Liquidity is framed in treasury language: balance sheet adjustments, treasury allocation, and OTC execution.",
        ],
      },
      {
        id: "market-makers",
        label: "Market Makers",
        url: "kraken.com/institutions/market-makers",
        image: capture("kraken-market-makers", 5489, "Trusted market access for market makers and HFT firms"),
        source: live("/market-makers"),
        icp: "Market makers and high-frequency trading firms that provide liquidity at scale.",
        concern: "Latency, API limits, fees, and access to capital. Every basis point counts.",
        headline: "Trusted market access for market makers and HFT firms since 2011",
        decisions: [
          "The most numbers-forward page in the suite: 190+ countries, 640+ assets, $2T+ annual volume, and under 1ms latency right below the hero.",
          "\u201CFor firms that move markets\u201D speaks to how this buyer sees itself, then backs it with incentives, capital access, and colocation.",
          "Specific economics like maker fees as low as -0.02% and up to 4x leverage replace vague \u201Ccompetitive pricing.\u201D",
          "The contact form becomes a three-step Apply, Qualify, Trade path, signalling a vetted program rather than an open signup.",
        ],
      },
      {
        id: "etp-issuers",
        label: "ETP Issuers",
        url: "kraken.com/institutions/etp-issuers",
        image: capture("kraken-etp-issuers", 4589, "Unparalleled infrastructure for scaling crypto ETPs"),
        source: live("/etp-issuers"),
        icp: "Issuers of crypto ETFs and ETPs that need execution, custody, and index data behind their products.",
        concern: "Reliable creation and redemption flows and index-quality pricing that regulators and investors trust.",
        headline: "Unparalleled infrastructure for scaling crypto ETPs",
        decisions: [
          "The subhead names the workflow this buyer runs every day: \u201Ccreation and redemption flows for crypto ETPs.\u201D",
          "The CF Benchmarks endorsement returns, now with BlackRock, Bitwise, Evolve, and Monochrome. The logo wall is tuned to the ICP.",
          "\u201CIndexing and valuation support\u201D ties benchmark data directly to NAV calculation and index tracking.",
        ],
      },
      {
        id: "venture-capitalists",
        label: "Venture Capitalists",
        url: "kraken.com/institutions/venture-capitalists",
        image: capture("kraken-venture-capitalists", 4783, "The platform of choice for VC firms and their portcos"),
        source: live("/venture-capitalists"),
        icp: "Crypto VC firms managing token holdings, and the portfolio companies they back.",
        concern: "Managing locked and vesting tokens safely, and giving portcos the best possible launch.",
        headline: "The platform of choice for VC firms and their portcos",
        decisions: [
          "The page sells to two customers at once. \u201CVC firms and their portcos\u201D makes Kraken valuable to the fund and to everything it invests in.",
          "Pantera, Multicoin, Arrington, Hack VC, and ParaFi sit directly under the hero. For VCs, peer logos are the trust signal.",
          "Custody copy speaks to VC-specific mechanics: fund allocations, lockups, vesting, and compliance controls.",
          "\u201CLaunch support for portco founders\u201D bridges to Kraken 360 and the protocol pages.",
        ],
      },
      {
        id: "governments",
        label: "Governments",
        url: "kraken.com/institutions/governments",
        image: capture("kraken-governments", 5030, "The secure path for governments to mitigate risk in digital assets"),
        source: archived(
          "June 23",
          "https://web.archive.org/web/20260623121625/https://www.kraken.com/institutions/governments",
        ),
        icp: "Treasurers, controllers, and CIOs at governments and public-sector institutions.",
        concern: "Public accountability. Any loss or misstep with public funds is a political risk as well as a financial one.",
        headline: "The secure path for governments to mitigate risk in digital assets",
        decisions: [
          "The most risk-first headline in the suite. It promises to \u201Cmitigate risk\u201D rather than unlock opportunity.",
          "\u201CBuilt for public funds\u201D names the actual roles, treasurers, controllers, and CIOs, and the \u201Coperational rigor\u201D they answer for.",
          "A large \u201C14+ years of institutional reliability\u201D moment makes longevity the headline proof point.",
          "\u201CTailored support for sovereign clients\u201D signals a dedicated relationship, not a generic enterprise tier.",
        ],
      },
    ],
  },
  {
    label: "Kraken 360",
    pages: [
      {
        id: "kraken-360",
        label: "Kraken 360",
        url: "kraken.com/institutions/kraken-360",
        image: {
          base: "kraken-360",
          width: 1440,
          height: 8609,
          alt: "Full-page capture of Kraken 360, the full-stack launch partner for protocols",
        },
        video: {
          sources: [
            { src: `${local}/kraken-360-launch-film.mp4`, type: "video/mp4" },
            { src: `${cdn}/b67265dd790bc51e8093f6c8ba45545c7b79814a.mp4`, type: "video/mp4" },
          ],
          poster: `${local}/kraken-360-video-poster.jpg`,
          label: "Kraken 360 launch film",
          left: 21.3194,
          top: 19.8746,
          width: 57.3611,
          aspectRatio: "16 / 9",
          radius: 1.46,
          fit: "contain",
        },
        source: live("/kraken-360"),
        icp: "Protocol foundations and token teams, from pre-TGE through scale.",
        concern: "Juggling separate vendors for listings, liquidity, custody, staking, and growth during a high-stakes launch.",
        headline: "The full-stack launch partner for protocols",
        decisions: [
          "\u201CPartner,\u201D not provider. \u201CEnd-to-end support from pre-TGE to scale\u201D promises a relationship, not a transaction.",
          "A logo wall of Algorand, Aptos, Avalanche, and others sits directly under the promise: \u201CFrom listing to infrastructure, trusted by leading protocols.\u201D",
          "The launch film opens on the problem, \u201CLaunching a protocol isn\u2019t just one thing,\u201D before introducing the solution.",
          "\u201CThe launch stack\u201D groups six service lines into a sequence a foundation can map onto its own roadmap, with custody through a Wyoming-chartered SPDI.",
        ],
      },
      {
        id: "protocols",
        label: "Protocols",
        url: "kraken.com/institutions/protocols",
        image: capture("kraken-protocols", 4492, "Everything protocols need to launch and scale"),
        source: live("/protocols"),
        icp: "Protocol teams evaluating Kraken across individual services before committing to the full 360 program.",
        concern: "Whether one partner can really cover liquidity, custody, distributions, treasury, and staking well.",
        headline: "Everything protocols need to launch and scale",
        decisions: [
          "\u201CFull-stack offerings to enable TVL growth\u201D ties every service to the metric protocol teams are judged on.",
          "Five offerings, token liquidity, custody, distributions, treasury, and staking, are laid out as a menu, with Kraken 360 as the bundled answer.",
          "A resources rail, including the TGE Checklist and \u201CThe Vendor Sprawl Problem,\u201D positions Kraken as the educator, not only the vendor.",
          "The form asks launch-specific questions, such as mainnet status and lockup needs, so sales starts the conversation already informed.",
        ],
      },
      {
        id: "protocol-investment",
        label: "Protocol Investment",
        url: "kraken.com/institutions/protocol-investment",
        image: capture("kraken-protocol-investment", 3337, "Kraken 360 Investments"),
        source: live("/protocol-investment"),
        icp: "Founders of pre-TGE and early post-TGE protocols seeking capital with built-in launch support.",
        concern: "Finding capital that helps a launch rather than adding another stakeholder to manage.",
        headline: "Kraken 360 Investments",
        decisions: [
          "\u201CWe invest early \u2013 then help protocols scale\u201D is the whole offer in seven words.",
          "\u201CCredibility at launch\u201D frames Kraken backing as a market signal of quality and seriousness from day one.",
          "\u201CStraightforward by design\u201D and \u201Ca small number of teams\u201D make selectivity part of the value, closing with \u201CApply for funding\u201D rather than \u201CGet in touch.\u201D",
        ],
      },
    ],
  },
]

export const showcasePages = showcaseGroups.flatMap((group) => group.pages)
