export type InterviewQuestion = {
  title: string
  question: string
  prompts: string[]
}

export type InterviewGuide = {
  intro: string
  questions: InterviewQuestion[]
}

const intro = "Could you briefly introduce yourself, the company, and what you're building?"

export const interviewGuides: Record<string, InterviewGuide> = {
  fomo: {
    intro,
    questions: [
      {
        title: "The Framing Question",
        question:
          "Crypto trading has traditionally looked like charts, order books and a dozen browser tabs. fomo looks, feels, and operates more like a social app. In simple terms, what is fomo and what problem does it solve?",
        prompts: [
          "What led us to create a social app (share a unique insight/thesis)...",
          "Most people discover through word of mouth...",
          "fomo turns investor behavior into...",
          "The first thing a new fomo user experiences is...",
        ],
      },
      {
        title: "The Social Graph Question",
        question:
          "Most financial platforms organize the world around specific assets. fomo organizes it around people. Why is the social graph becoming such an important layer of financial discovery?",
        prompts: [
          "People already learn from...",
          "The difference with onchain trading is...",
          "Reputation becomes...",
          "People are naturally drawn to...",
        ],
      },
      {
        title: "The Thesis-Driven Culture Question",
        question: "How do you think the thesis-driven culture on fomo differs from pure copy-trading?",
        prompts: [
          "Creator rewards, real skin-in-the-game...",
          "The social aspect of discussing various theses and critically thinking ultimately leads to investors sharpening their intellect and frameworks...",
          "Thesis-driven word-of-mouth is ultimately what drives engagement and discovery...",
        ],
      },
      {
        title: "The “Why Solana” Question",
        question:
          "fomo was born with deep Solana roots even as you’ve expanded the product. What did building on Solana teach you about what a consumer crypto product should feel like?",
        prompts: [
          "What stood out immediately was...",
          "Solana taught us...",
          "The infrastructure disappears when...",
          "The collaborative nature of the Solana ecosystem...",
        ],
      },
      {
        title: "The “Why Solana” Question, v2",
        question: "When you and Se were building fomo, what qualities were you looking for in a chain?",
        prompts: [
          "Ability to provide gasless transactions to users (Solana’s speed and cost profile make real-time social and HFT possible)...",
          "Solana has the strongest adoption among retail investors...",
          "The ecosystem is quick to collaborate and build...",
        ],
      },
      {
        title: "The Trust Question",
        question:
          "Social trading can be enormously powerful, but social media can also reward noise and hype. How do you build an app where reputation is tied to what people actually do onchain?",
        prompts: ["A post can say anything...", "Onchain history gives you...", "Trust starts with...", "Leaderboards..."],
      },
      {
        title: "The Stocks Question",
        question:
          "Now that tokenized equities are becoming available across Solana apps, what happens when the same feed that helps someone discover a crypto asset can also surface stocks, ETFs and eventually other financial products?",
        prompts: ["The feed becomes...", "Users stop thinking in categories like...", "The opportunity is..."],
      },
      {
        title: "The Singapore / Asia Question",
        question:
          "From what you’re seeing, is the Asian consumer adopting onchain finance differently from the U.S. consumer?",
        prompts: ["In Asia we’re seeing...", "The biggest behavioral difference is...", "Singapore is interesting because..."],
      },
      {
        title: "The Token Supercycle Question",
        question:
          "How do you think fomo contributes to the token supercycle? Could the token supercycle be driven less by the creation of new tokens and more by giving hundreds of millions of people a better way to discover and use existing tokens?",
        prompts: [
          "The token supercycle is...",
          "The token supercycle and fomo help provide universal basic ownership, where anyone with an internet connection can own a piece of what the economy produces...",
          "In five years, trading will look like (anyone with an internet connection can access)...",
        ],
      },
      {
        title: "The Transparency Question",
        question:
          "Traditional social trading apps suffer from confirmation bias: people only post their wins. How does full onchain transparency change the game?",
        prompts: [
          "On fomo every trade is...",
          "fomo provides a real, unfiltered look into the lives of real traders unlike any other app...",
          "The institutions that ignore this will...",
        ],
      },
      {
        title: "The Consumer Behavior Question",
        question:
          "You came from dYdX building for institutions, yet fomo is built with deep empathy for the normal user who wants to “trench” but finds the experience terrible. What did that experience teach you about consumer behavior?",
        prompts: [
          "At dYdX I saw (or thought deeply about)...",
          "The average person still faces...",
          "fomo is designed so that...",
        ],
      },
      {
        title: "The Discovery / Celebrity Trader Question",
        question:
          "You compare fomo leaderboards to TikTok’s algorithm: anyone can go viral. Do you believe traders are becoming the next generation of celebrities?",
        prompts: [
          "On traditional platforms only...",
          "On fomo a strong 24-hour performance can...",
          "The next financial celebrities will come from...",
          "fomo’s algorithm-like distribution means new people go viral daily...",
        ],
      },
      {
        title: "The Breakpoint Question",
        question:
          "By Breakpoint, what would convince you that fomo and onchain social trading have crossed over from memecoin phenomenon into the mainstream social layer of finance?",
        prompts: [
          "We’re coming to London to...",
          "The signal I’d watch is...",
          "By Breakpoint 2026, we want to have...",
          "One key metric I pay attention to is...",
        ],
      },
    ],
  },
  backpack: {
    intro,
    questions: [
      {
        title: "The Framing Question",
        question:
          "Backpack Securities lets you turn a real security into a token, and back, with a single API call, and you recently opened that to every Solana developer. In plain terms, what did you just make possible?",
        prompts: ["What Backpack Securities does is...", "For an everyday investor, that means...", "This enables..."],
      },
      {
        title: "The Ownership Question",
        question:
          "There’s a big distinction between tracking the price of a stock and owning something that can be redeemed 1:1 into the underlying security. Why was that relationship non-negotiable for Backpack?",
        prompts: [
          "Ownership matters because...",
          "1:1 redeemability is...",
          "Every token connects back to...",
          "The two-way door means...",
        ],
      },
      {
        title: "The 24/7 Market Question",
        question:
          "Traditional equities stop trading every afternoon and every weekend, but the information affecting those companies doesn’t take any time off. What happens to price discovery when the asset itself becomes continuously tradable?",
        prompts: [
          "Price discovery...",
          "Tokenization allows...",
          "Investors already crave 24/7 trading...",
          "Markets tend toward more access, more availability. Tokenization is a continuation of the historical trend across techno-financial advances...",
        ],
      },
      {
        title: "The “It’s All Just Finance” Question",
        question:
          "You’ve said the DeFi-versus-CeFi debate is momentary. Walk me through the world you’re actually building for.",
        prompts: [
          "The line between DeFi and CeFi disappears when...",
          "For Backpack, that means...",
          "In five years, “crypto exchange” will just mean...",
        ],
      },
      {
        title: "The “Why Solana” Question",
        question:
          "You could build a regulated exchange and brokerage on any chain. For moving real-world securities onchain, why Solana?",
        prompts: [
          "What stood out immediately was... speed, cost, community...",
          "For settling securities, the deciding factor is...",
          "For a market that trades 24/7, Solana is...",
          "Internet Capital Markets need...",
        ],
      },
      {
        title: "The Singapore Question",
        question:
          "In 1968, Singapore created the Asian Dollar Market to solve a structural problem: when London closed, Asian markets hadn’t opened yet, so capital sat idle. Singapore turned its time zone into a bridge and positioned itself as a neutral entrepôt where global capital could keep flowing. Today you’re bringing real stocks onchain so they can trade 24/7 with global distribution. Is tokenizing equities on Solana the natural next step of that same idea, executed with blockchain instead of banking hours and paper?",
        prompts: [
          "The ADM was TradFi’s attempt at continuous markets...",
          "What we’re doing with tokenized stocks removes the remaining constraints to capital mobility...",
          "Singapore matters in this token supercycle story because...",
        ],
      },
      {
        title: "The Distribution Question",
        question:
          "Once Backpack tokenizes a security, it can appear across wallets, aggregators, DEXs and lending markets. Is that distribution layer the real breakthrough of putting securities onchain?",
        prompts: [
          "A brokerage provides an investor with access to...",
          "Solana gives the asset access to...",
          "Distribution changes because... (broader, deep liquidity...)",
        ],
      },
      {
        title: "The Token Supercycle Question",
        question:
          "Breakpoint’s theme is the Token Supercycle: the token becoming the default form factor for every asset. Do you see it forming, and what does it mean for an exchange like Backpack?",
        prompts: ["The token supercycle is...", "For an exchange like Backpack, the token supercycle means..."],
      },
      {
        title: "The Institutions Question",
        question:
          "The next trillion is coming onchain. From your seat, what does that chapter ask of traditional brokerages and exchanges, and what has Backpack put in place to be ready for it?",
        prompts: [
          "The thing that has to change (or has changed) is...",
          "Inside Backpack, that meant we positioned...",
          "Institutions need... Solana and Backpack provide...",
        ],
      },
      {
        title: "The Breakpoint Question",
        question:
          "Breakpoint London brings together builders, capital, institutions and policymakers, not to ask whether this future happens but to build it together. What is Backpack bringing to that room?",
        prompts: [
          "We’re coming to London to...",
          "The thing we want capital markets to understand is...",
          "By Breakpoint 2026, we want to have...",
        ],
      },
    ],
  },
  kamino: {
    intro,
    questions: [
      {
        title: "The Framing Question",
        question:
          "Kamino began as a DeFi lending platform but is increasingly describing itself as a credit layer for onchain finance. What’s the difference?",
        prompts: ["Lending was the starting point...", "Credit infrastructure means...", "The next customer looks like..."],
      },
      {
        title: "The “Tokenization Is Step One” Question",
        question:
          "Your new CEO says tokenization is only the starting point. What’s the harder, more important step that comes after?",
        prompts: ["Tokenization is the easy part...", "The real unlock is...", "An asset becomes real capital when..."],
      },
      {
        title: "The Tokenized Stocks as Collateral Question",
        question:
          "We’re now at the point where tokenized stocks such as SPY, QQQ and Nvidia can be used as collateral to generate onchain yield. Is this the moment tokenization moves from representation to actual financial utility?",
        prompts: ["Tokenizing a stock gives you...", "Using it as collateral gives you...", "That’s the bigger unlock..."],
      },
      {
        title: "The Custody Question",
        question:
          "One barrier for institutions has always been “I can’t move these assets out of qualified custody.” How important is the bridge you’ve built around that constraint?",
        prompts: ["Institutions can’t simply...", "The custody integration allows...", "This opens the door to..."],
      },
      {
        title: "The “Why Solana” Question",
        question:
          "Credit markets require constant pricing, liquidations and settlement. What makes Solana suited to being the execution layer underneath that system?",
        prompts: [
          "What stood out immediately was...",
          "For credit infrastructure, the deciding factor is...",
          "At institutional scale, Solana is...",
        ],
      },
      {
        title: "The Institutional Vault Question",
        question:
          "Galaxy just launched curated USDC and USDT yield vaults on Kamino. What does an institutional risk manager bring to DeFi that wasn’t there before?",
        prompts: ["Institutions need...", "A curator controls...", "The result is..."],
      },
      {
        title: "The Non-Custodial Vault Question",
        question:
          "Kamino’s vaults let a curator run a strategy across many depositors while each investor’s assets stay cryptographically segregated and under their own control. How does that change the risk and regulatory conversation for institutions compared with traditional pooled vehicles?",
        prompts: [
          "Historically, collective administration and legal title usually came as a package, but vaults are unique in that they separate...",
          "A properly designed non-custodial vault breaks the traditional link by...",
          "For an institution evaluating onchain yield, that distinction means...",
        ],
      },
      {
        title: "The Singapore Question",
        question:
          "You’ve worked on both sides of the TradFi and crypto divide. From Singapore specifically, are you seeing the institutional conversation move from “should we go onchain?” toward “how do we actually use this infrastructure?”",
        prompts: [
          "A few years ago...",
          "Today the question is...",
          "Singapore’s long tradition of regulatory certainty and active sandboxes (Project Guardian) positions it to...",
        ],
      },
      {
        title: "The Token Supercycle Question",
        question:
          "If stocks, funds, and eventually most financial assets become tokens, does almost every asset eventually become potential collateral?",
        prompts: [
          "The token supercycle is...",
          "Once an asset is programmable...",
          "In five years, the credit market will...",
        ],
      },
      {
        title: "The Institutions Question",
        question:
          "The next trillion is coming onchain. From your point of view, what does that chapter ask of traditional credit providers, and what has Kamino put in place to be ready for it?",
        prompts: ["The thing that has to change is...", "For Kamino, that means...", "Programmable capital will..."],
      },
      {
        title: "The Breakpoint Question",
        question:
          "Breakpoint London brings together builders, capital, institutions and policymakers to build this future. What is Kamino bringing to that room?",
        prompts: [
          "We’re coming to London to...",
          "What we want credit markets to understand is...",
          "By Breakpoint 2026, we want to have...",
        ],
      },
    ],
  },
  kast: {
    intro,
    questions: [
      {
        title: "The Framing Question",
        question:
          "KAST is a bank with no traditional banking rails underneath; it’s stablecoins all the way down. In simple terms, what does that give a user that a normal bank can’t?",
        prompts: [
          "KAST is...",
          "For someone without good or reliable banking infrastructure, that means...",
          "The moment it clicks is when...",
          "The impact we have is...",
          "We set out to solve...",
        ],
      },
      {
        title: "The Emerging-Markets Question",
        question:
          "A lot of your users are in places where the local banking system fails them or falls short. What does a real dollar account that “just works” globally change for them?",
        prompts: [
          "For a user in an emerging market...",
          "The thing they couldn’t do before is...",
          "Stablecoins matter most where...",
        ],
      },
      {
        title: "The Circle-to-KAST Question",
        question:
          "You helped grow Circle’s USDC across Asia, then left to build the consumer product on top of stablecoins. What did you see that made you bet on the spending side?",
        prompts: ["At Circle I saw...", "What was missing was...", "The bet/thesis with KAST is..."],
      },
      {
        title: "The “Why Solana” Question",
        question:
          "You settle top-ups and operate heavily on Solana. For a consumer financial app, what made Solana the optimal choice?",
        prompts: [
          "We chose Solana because...",
          "For consumer payments, the deciding factor is... (speed, time to finality, throughput)",
          "At our volume, Solana provides... (scalability)",
        ],
      },
      {
        title: "The Spend-Earn-Send Question",
        question:
          "Your pitch is that stablecoins should spend like dollars (via the card), earn like savings, and arrive anywhere in seconds. Which of those is actually the hardest to deliver?",
        prompts: [
          "The hardest part is...",
          "We solved it by...",
          "For the user, it should feel like...",
          "We envision a future where...",
        ],
      },
      {
        title: "The Singapore Question",
        question:
          "You spent years building in the APAC financial ecosystem before KAST. What did Singapore teach you about the conditions required for stablecoins to move from crypto infrastructure into mainstream finance?",
        prompts: [
          "Singapore understood early that...",
          "Singapore is well known for its builder-friendly sandboxes and regulatory clarity around financial innovation...",
          "The next phase is...",
        ],
      },
      {
        title: "The Token Supercycle Question",
        question:
          "Stablecoins have already tokenized dollars at scale. Does tokenizing money first make it almost inevitable that stocks, funds and other assets follow? How do you see KAST contributing to the token supercycle?",
        prompts: [
          "The token supercycle is...",
          "Universal Basic Ownership is something KAST contributes to directly with our mission to expand access...",
          "Money is the base layer...",
          "In five years, a “bank” will...",
        ],
      },
      {
        title: "The Breakpoint Question",
        question:
          "Breakpoint London brings together builders, capital, institutions and policymakers. What does a stablecoin-native bank want that room to understand?",
        prompts: [
          "We’re coming to London to...",
          "The trends we are seeing in adoption...",
          "Consumer behavior...",
          "By Breakpoint 2026, we want to have...",
        ],
      },
    ],
  },
  solmate: {
    intro: "Could you briefly introduce yourself, Solmate, and what the company is building?",
    questions: [
      {
        title: "The Framing Question",
        question:
          "Most people still think of a crypto treasury company as simply “buying and holding tokens.” What is Solmate actually doing, and why does the public-market structure matter?",
        prompts: [
          "Solmate is...",
          "Holding SOL on a public balance sheet is different from...",
          "For traditional investors, that means...",
          "The infrastructure layer we are building in the UAE adds...",
        ],
      },
      {
        title: "The SOL Treasury Question",
        question:
          "You hold well over a million SOL and have continued to accumulate. What is the long-term thesis for running a large, transparent SOL treasury inside a Nasdaq-listed company?",
        prompts: [
          "A productive treasury means...",
          "Staking and infrastructure yield turn idle SOL into...",
          "Transparency on a public company creates...",
          "The goal is to become...",
        ],
      },
      {
        title: "The UAE / Infrastructure Question",
        question:
          "Solmate is building Solana infrastructure (validators, RPC, etc.) in the UAE. Why is Abu Dhabi the right place to put real hardware and institutional-grade Solana infrastructure?",
        prompts: [
          "The UAE brings...",
          "Institutional capital in the region wants...",
          "Building the physical layer (validators + RPC) means...",
          "This positions Solmate as...",
        ],
      },
      {
        title: "The Public Markets Question",
        question:
          "You are one of the few pure-play Solana treasury companies listed on Nasdaq. What does being a public company unlock that a private treasury or foundation vehicle cannot?",
        prompts: [
          "Access to public capital markets provides...",
          "Traditional allocators can now get SOL exposure through...",
          "The discipline of quarterly reporting and mNAV visibility forces...",
          "Dual-listing ambitions (Nasdaq + ADX) would...",
        ],
      },
      {
        title: "The “Why Solana” Question",
        question:
          "Why did Solmate choose to concentrate its treasury and infrastructure efforts specifically on Solana rather than a multi-asset or Bitcoin-style treasury model?",
        prompts: [
          "What stood out immediately was...",
          "Solana’s performance characteristics make it uniquely suited for...",
          "The ecosystem’s growth in real usage (DeFi, RWAs, payments) means...",
          "For a treasury + infrastructure company, Solana offers...",
        ],
      },
      {
        title: "The Token Supercycle Question",
        question:
          "We just saw tokenized equity holders on Solana cross 1 million addresses, up from roughly 300k at the start of August. From your seat as a public Solana treasury, does this kind of adoption metric confirm that the token is becoming the default wrapper for real-world assets, and what does that mean for the size of the opportunity?",
        prompts: [
          "The token supercycle is...",
          "Crossing 1 million tokenized equity holders on Solana shows...",
          "When real assets live as tokens at scale, treasuries like ours become...",
          "In five years, public digital-asset treasuries will...",
        ],
      },
      {
        title: "The Institutions Question",
        question:
          "The next wave of capital is institutional. What does a Nasdaq-listed Solana treasury and infrastructure company have to get right so that traditional allocators can comfortably put meaningful size into SOL through a public vehicle?",
        prompts: [
          "The thing that has to change is...",
          "Inside Solmate, that meant...",
          "Institutions need transparency, regulated custody pathways, and...",
          "Being publicly listed with real infrastructure in a major financial hub allows...",
        ],
      },
      {
        title: "The Capital Efficiency / Yield Question",
        question:
          "Simply holding SOL is one thing. Turning a large treasury into a productive, yield-generating asset is another. How are you thinking about capital efficiency and yield beyond basic staking?",
        prompts: [
          "Holding SOL is the base layer...",
          "Staking + infrastructure services turn it into...",
          "For shareholders, the goal is...",
          "The combination of treasury yield and operating infrastructure creates...",
        ],
      },
      {
        title: "The Capital Efficiency Question, v2",
        question:
          "Right now, Solmate stakes a large majority of the SOL it holds and also runs validator infrastructure. Are more advanced strategies like covered calls or options overlays part of the picture?",
        prompts: [
          "Staking is the foundation because... (risk, counterparty exposure)",
          "Validator and infrastructure revenue adds...",
          "When we look at more advanced strategies such as covered calls or options...",
        ],
      },
      {
        title: "The DAT Reflexivity Question (for Ron)",
        question:
          "You’ve posted on X that “DATs have a reflexivity that the market is still underestimating”: asset goes up, mNAV expands, more capital comes in, more accumulation follows. What does that reflexivity mean in practice, and how is Solmate built to capture it?",
        prompts: [
          "The reflexivity loop is...",
          "Most people still underestimate it because...",
          "The strongest DATs turn market momentum into...",
          "At Solmate, we...",
        ],
      },
      {
        title: "The Singapore / Regional Hub Question",
        question:
          "Singapore has become a key node for institutional digital-asset activity in Asia. From the UAE, how do you see the relationship between Middle East capital, Singapore’s regulatory clarity, and Solana’s ecosystem?",
        prompts: [
          "The UAE and Singapore both offer...",
          "Middle East capital is looking for...",
          "The Solana ecosystem...",
          "The regional opportunity is...",
        ],
      },
      {
        title: "The Breakpoint Question",
        question:
          "Breakpoint London brings together builders, capital, institutions and policymakers. What does Solmate want that room to understand about public Solana treasuries and the infrastructure being built in the UAE?",
        prompts: [
          "We’re coming to London to...",
          "The message from a Nasdaq-listed Solana treasury is...",
          "By Breakpoint 2026, we want to have...",
          "The thing capital markets still under-appreciate is...",
        ],
      },
    ],
  },
}
