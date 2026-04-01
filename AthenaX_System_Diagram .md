# AthenaX — Platform System Diagram

---

## 1. High-Level System Map

```
ATHENAX ROOT
├── Home                  /          — landing + launch feed preview
├── Launch ★              /launch    — primary discovery engine
├── Research              /research  — papers, archive, leaderboard
├── Researchers           /researchers — ARS-scored directory
├── Startup Marketplace   /startups  — fundraising + investor discovery
├── Terminal              /terminal  — investor intelligence
├── Dashboard             /dashboard — saved / voted / followed
├── Feed                  /feed      — personalised activity
├── Topics                /topics/:slug — SEO index pages
├── Companies             /companies — labs, unis, sponsors, investors
├── Docs                  /docs      — guides + ARS standards
├── Profile               /profile   — user ARS + applications
└── Admin                 /admin     — moderation queues (admin only)
```

---

## 2. Page Breakdown

### Launch ★
```
├── Launch feed (ranked by calcLaunchScore)
├── Sector filters (AI / Robotics / Biotech / Crypto / DevTools / Infra / Climate)
├── Time tabs (Today / This Week / This Month)
├── Submit launch modal (tier selector)
├── Promo tiers (Free / $2K / $7.5K / $15K)
└── Launch Detail  /launch/:slug
    ├── Product description + founders + ARS scores
    ├── Research lineage panel (linked papers)
    ├── DEVELOPER_ACTIVITY.SYS (views, GitHub stars, bookmarks)
    ├── INVESTOR_SIGNALS.SYS (registrations, terminal watchers)
    ├── TALENT_PIPELINE.SYS (researchers interested, open roles)
    ├── DISCUSSION.SYS (comments thread)
    └── Vote / Bookmark / Share
```

### Research
```
├── Archive tab (media, essays, logs)
├── Papers tab
├── ARS Leaderboard tab
├── Paper Detail  /research/:slug
│   ├── Abstract + metrics
│   ├── Products Built on This Research panel
│   └── Related papers
└── Submit Paper
```

### Researchers
```
├── Directory with filters (ARS range / sector / open to hire / cohort eligible)
├── Follow per researcher
└── Researcher Onboarding  /researcher-onboarding
    ├── Step 1 — Claim profile
    ├── Step 2 — Import papers (arXiv ID)
    ├── Step 3 — ARS score generated
    └── Step 4 — Go live (unlock bounties / talent / cohort / terminal)
```

### Startup Marketplace
```
├── Startup cards (raise amount, valuation, stage, ARS founders)
├── Sector + sort filters (investor interest / votes / dev views / GitHub stars)
├── Register Investor Interest (stateful, live counter)
├── Bookmark startup
├── Research lineage links → Paper Detail
└── List Your Startup CTA
```

### Terminal
```
├── Search tab
├── Trending tab (cross-sector ARS velocity)
├── Protocol Intel (Anthropic / Boston Dynamics / Recursion / Together AI / ARCH / CoreWeave)
├── Graph Explorer
└── Access / pricing tiers ($500 Individual / $3.5K Team / Custom Enterprise)
```

### Dashboard
```
├── Saved products (bookmarkSvc)
├── Voted products (voteSvc)
├── Followed products / researchers / topics (followSvc)
└── Recent activity feed (notifSvc)
```

### Companies
```
├── Labs directory
├── Universities
├── Sponsors (with SPONSOR_ROI.SYS panels)
├── Founders page (ARS-ranked)
└── Investors page (Terminal subscribers)
```

### Admin  *(admin role only)*
```
├── Launch moderation queue
├── Paper review queue
├── Cohort application review
├── Bounty review queue
├── Platform metrics
└── Revenue tracking
```

---

## 3. Navigation Connections

```
Home                →  Launch (primary CTA)
Home                →  Research Archive
Home                →  Terminal
Home                →  Bounties / Cohorts

Launch Feed         →  Launch Detail
Launch Detail       →  Paper (research lineage)
Launch Detail       →  Researchers (founder profile)
Launch Detail       →  Startup Marketplace
Launch Detail       →  Terminal (topic query)
Launch Detail       →  Topics/:sector

Research Paper      →  Launch Detail (Products Built on This)
Research Paper      →  Terminal (topic pill click)
Research Paper      →  Related Papers

Researchers         →  Bounties (apply)
Researchers         →  Cohorts (apply)
Researchers         →  Startup Marketplace

Terminal            →  Launch Detail (ARS alert → startup)
Terminal            →  Researchers (ARS velocity)

Dashboard           →  Launch Detail (saved items)
Dashboard           →  Feed (full activity)
Dashboard           →  Researchers (manage follows)

Topics/:slug        →  Launch (filtered)
Topics/:slug        →  Research (filtered)
Topics/:slug        →  Bounties (filtered)
```

---

## 4. User Flows

### Researcher Flow
```
Register as Researcher
  └── Researcher Onboarding
        ├── Claim profile
        ├── Import papers (arXiv ID)
        ├── ARS score generated
        └── Unlock tiers
              ARS 4.0 → Bounties eligible
              ARS 5.0 → Talent marketplace visible
              ARS 6.5 → Cohort eligible
              ARS 8.0 → Terminal featured

Apply to Bounty  →  earn funding
Apply to Cohort  →  receive $150–250K investment
Found startup    →  Launch on AthenaX
```

### Founder Flow
```
Register as Founder
  └── Submit Launch
        ├── Choose promo tier (Free → $15K)
        ├── Link research papers
        └── Add ARS-scored founders

Launch goes live
  ├── Developers vote + comment
  ├── Investors register interest
  └── Talent pipeline fills

Track via Sponsor Dashboard
  ├── Dev views, GitHub stars
  ├── Investor interest count
  └── Hires via AthenaX
```

### Investor Flow
```
Land on Home
  └── Open Terminal
        ├── Search by topic / lab / ARS
        ├── Track ARS velocity signals
        └── Follow researchers

  └── Startup Marketplace
        ├── Filter by sector + raise stage
        ├── Register Investor Interest
        └── View research lineage

  └── Launch Feed
        ├── Sort by Investor Interest
        └── Launch Detail → register interest
```

### Developer / Normal User Flow
```
Land on Home
  └── See Today's Launches
        └── Click Launch Detail
              ├── Vote ▲
              ├── Comment 💬
              ├── Bookmark ★
              └── Follow product / researcher

Dashboard  →  personalised saved items
Feed       →  daily activity from follows
Return daily for new launches
```

---

## 5. Data Flow

```
RESEARCH LAYER
  Papers (SEED_PAPERS)
    ├── citations, peer reviews, downloads, votes
    └── feeds → calcARS() → ARS score per researcher

REPUTATION LAYER
  ARS Score (per researcher)
    ├── unlocks: bounties / talent / cohort / terminal featured
    ├── shown on: researcher cards, launch listings, startup cards
    └── drives: investor discovery in Terminal

LAUNCH LAYER
  Launches (SEED_LAUNCHES)
    ├── votes, devViews, githubStars, investorRegs, comments[]
    ├── ranked by: calcLaunchScore()
    │     score = (votes × 0.4) + (devViews × 0.0004)
    │           + (githubStars × 0.2) + (investorRegs × 2.0)
    │           + (papers.length × 5.0)
    └── linked to:
          papers   ← research lineage
          founders ← researchers
          sector   ← topics/:slug

CAPITAL LAYER
  Startups (SEED_STARTUPS)
    ├── raisingAmount, valuation, stage
    ├── investorInterest counter (live, per session)
    └── links to: launch listings, research lineage, founders

ENGAGEMENT LAYER
  followSvc    →  notifications  →  personalised feed
  bookmarkSvc  →  dashboard saved items
  voteSvc      →  persistent votes per user
  notifSvc     →  getFeedSignals()  →  Home feed panel
```

---

## 6. System Summary — How Everything Connects

- **Pipeline:** Research → Reputation → Launch → Technology → Capital. Every page serves exactly one stage. Home, Terminal, and Profile are hubs that span multiple stages.

- **ARS is the quality filter.** Every launch listing, marketplace card, and role shows ARS scores. Nothing surfaces without a research credential. Signal density stays high at scale.

- **Launch is the traffic engine.** Home shows today's top launches. Every research paper links to launches built on it. Every researcher profile links to products they founded.

- **Research creates credibility.** Paper → launch lineage is visible on every product card. Investors see the citation graph behind a startup before committing. This is the feature Product Hunt cannot replicate.

- **Follow system creates retention.** `followSvc` + `notifSvc` + `bookmarkSvc` generate a personalised feed on the homepage and dashboard. Users return daily without needing a new launch.

- **Terminal monetises investor intelligence.** ARS velocity signals (who is about to found a company) are the Terminal's core product. Investors subscribe ($500–$50K/mo) to discover founders before valuations move.

- **Cohorts close the loop.** Researchers → cohorts → startups → Launch. Graduates get priority listing. AthenaX takes 5–8% equity. The portfolio is also the platform's best distribution channel.

- **Sectors are additive.** `TOPIC_META` defines 7 sectors. Adding a new sector = new seed entries + new category pill. No structural changes needed.

- **B2B ROI is visible.** `DEVELOPER_ACTIVITY`, `INVESTOR_SIGNALS`, and `TALENT_PIPELINE` panels on every Launch Detail page give companies measurable evidence of outcomes.

- **Admin closes the moderation loop.** Launch, paper, cohort, and bounty queues flow through `/admin` with approve/reject actions, plus platform metrics and revenue tracking.
