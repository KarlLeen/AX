// AthenaX_Reborn — v16 — Where New Products Begin
import React, { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════
// SEED DATA
// ═══════════════════════════════════════════════════════════
const SEED_LABS = [
  { id:"lab_1", name:"Anthropic Alignment Science", focus:"Constitutional AI, Interpretability & RLHF Safety", partners:["Stanford","Oxford FHI"], papers:47, tags:["AI Alignment","Interpretability","RLHF"], description:"Anthropic's core research division advancing Constitutional AI, mechanistic interpretability, and scalable oversight. Produces foundational safety research influencing the entire frontier AI field.", researchers:["Chris Olah","Amanda Askell","Jared Kaplan"], active:true },
  { id:"lab_2", name:"Stanford HAI", focus:"Human-Centered AI, Foundation Models & AI Policy", partners:["Stanford","MIT"], papers:312, tags:["Foundation Models","AI Policy","Human-AI Interaction"], description:"Stanford's Human-Centered AI Institute bridges technical research and societal impact — producing landmark work on foundation model evaluation, AI governance, and human-AI collaboration.", researchers:["Percy Liang","Fei-Fei Li","Andrew Ng"], active:true },
  { id:"lab_3", name:"MIT CSAIL", focus:"Robotics, Computer Vision & Distributed Systems", partners:["MIT","Harvard"], papers:1240, tags:["Robotics","Computer Vision","Distributed Systems"], description:"MIT's Computer Science and Artificial Intelligence Laboratory spans robotics, autonomous systems, distributed computing, and language — one of the world's most productive research centers.", researchers:["Josh Tenenbaum","Daniela Rus","Tommi Jaakkola"], active:true },
  { id:"lab_4", name:"Broad Institute", focus:"Genomics, Synthetic Biology & Computational Biology", partners:["MIT","Harvard"], papers:890, tags:["Synthetic Biology","Genomics","Drug Discovery"], description:"The Broad Institute pioneers computational approaches to genomics and synthetic biology — the research foundation for a generation of biotech startups transforming medicine.", researchers:["Feng Zhang","Eric Lander","Aviv Regev"], active:true },
  { id:"lab_5", name:"EleutherAI", focus:"Open-Source LLMs, Evaluation & Interpretability", partners:["University of Toronto","Independent"], papers:83, tags:["Open-Source LLMs","Evals","Mechanistic Interpretability"], description:"EleutherAI is a decentralized research collective that produced GPT-Neo, The Pile dataset, and the LM Evaluation Harness — the de facto standard for open LLM benchmarking.", researchers:["Stella Biderman","Nora Belrose","Sid Black"], active:true },
  { id:"lab_6", name:"CMU Robotics Institute", focus:"Autonomous Systems, Manipulation & Field Robotics", partners:["Carnegie Mellon","DARPA"], papers:647, tags:["Autonomous Robots","Manipulation","Field Robotics"], description:"The world's largest robotics research program. CMU Robotics pioneered autonomous vehicles, surgical robots, and planetary exploration systems — and continues to spin out category-defining robotics companies.", researchers:["Howie Choset","Chris Atkeson","Martial Hebert"], active:true },
];

const SEED_PAPERS = [
  { id:"001", title:"Scaling Laws for Neural Language Models", authorIds:["user_001"], authors:["Jared Kaplan","Sam McCandlish","Tom Henighan"], university:"Johns Hopkins / OpenAI", lab:"Anthropic Alignment Science", topic:"Foundation Models", citations:4821, downloads:89400, reviewScore:9.9, peerReviews:34, abstract:"We study empirical scaling laws for language model performance on the cross-entropy loss. The loss scales as a power-law with model size, dataset size, and compute — with trends spanning more than seven orders of magnitude.", year:2020, status:"published", votes:1847 },
  { id:"002", title:"Constitutional AI: Harmlessness from AI Feedback", authorIds:["user_002"], authors:["Yuntao Bai","Saurav Kadavath","Amanda Askell"], university:"Anthropic", lab:"Anthropic Alignment Science", topic:"AI Alignment", citations:1247, downloads:31200, reviewScore:9.4, peerReviews:18, abstract:"We propose Constitutional AI — a method for training a harmless AI assistant through self-critique and revision guided by a set of principles, without human-labeled harm data.", year:2022, status:"published", votes:892 },
  { id:"003", title:"Attention Is All You Need", authorIds:["user_003"], authors:["Ashish Vaswani","Noam Shazeer","Niki Parmar"], university:"Google Brain", lab:"Stanford HAI", topic:"Foundation Models", citations:98241, downloads:2100000, reviewScore:10.0, peerReviews:61, abstract:"We propose the Transformer — a model architecture based solely on attention mechanisms, dispensing with recurrence entirely. Now the foundation of every major language model in production.", year:2017, status:"published", votes:14203 },
  { id:"004", title:"Toolformer: Language Models Can Teach Themselves to Use Tools", authorIds:["user_004"], authors:["Timo Schick","Jane Dwivedi-Yu","Roberto Dessi"], university:"Meta AI Research", lab:"EleutherAI", topic:"Autonomous AI Agents", citations:892, downloads:24700, reviewScore:9.1, peerReviews:11, abstract:"We introduce Toolformer — a model trained to decide which APIs to call, when to call them, and how to incorporate results into future prediction, with no human annotation required.", year:2023, status:"published", votes:634 },
  { id:"005", title:"CRISPR-Cas9 Genome Editing: Precision, Efficiency and Therapeutic Applications", authorIds:["user_005"], authors:["Feng Zhang","Jennifer Doudna","Emmanuelle Charpentier"], university:"Broad Institute / UC Berkeley", lab:"Broad Institute", topic:"Synthetic Biology", citations:34102, downloads:412000, reviewScore:9.9, peerReviews:47, abstract:"A comprehensive analysis of CRISPR-Cas9 genome editing precision and off-target effects, with systematic evaluation of therapeutic delivery strategies for in vivo applications.", year:2018, status:"published", votes:8234 },
  { id:"006", title:"Evaluating Large Language Models Trained on Code", authorIds:["user_002"], authors:["Mark Chen","Jerry Tworek","Heewoo Jun"], university:"OpenAI", lab:"Stanford HAI", topic:"Developer Tools", citations:3124, downloads:67800, reviewScore:9.6, peerReviews:22, abstract:"We introduce HumanEval — an evaluation dataset measuring functional correctness for synthesizing programs from docstrings. A foundational benchmark for code-generating AI systems.", year:2021, status:"published", votes:2103 },
  { id:"007", title:"End-to-End Learning for Robotic Manipulation via Diffusion Models", authorIds:["user_003"], authors:["Chi Cheng","Siyuan Feng","Zhenjia Xu"], university:"Columbia University", lab:"CMU Robotics Institute", topic:"Robotics", citations:847, downloads:18400, reviewScore:9.0, peerReviews:14, abstract:"We present Diffusion Policy — a robotic manipulation framework that learns end-to-end visuomotor policies using diffusion model architectures, achieving state-of-the-art results across 12 manipulation benchmarks.", year:2023, status:"published", votes:712 },
];

const SEED_SPONSORS = [
  { name:"Andreessen Horowitz (a16z)", category:"Venture Capital",      amount:"$3.2M", ticker:"a16z",      programs:14, why:"Funding frontier research across AI, biotech, and developer infrastructure to identify breakout researchers before company formation — primary pipeline for a16z's technology portfolio." },
  { name:"Microsoft Research",         category:"Technology / Cloud",   amount:"$2.1M", ticker:"MSFT",      programs:8,  why:"Sponsoring research in AI systems, distributed computing, and developer tooling to advance the science underlying Azure, Copilot, and GitHub Copilot infrastructure." },
  { name:"Together AI",                category:"Compute & Inference",  amount:"$900K", ticker:"TOGETHER",  programs:5,  why:"Funding open-source model research and efficient fine-tuning techniques that feed Together's distributed inference platform and open research ecosystem." },
  { name:"Hugging Face",               category:"Open Technology",      amount:"$600K", ticker:"HF",        programs:6,  why:"Sponsoring model evaluation, dataset research, and open-source development to advance open technology ecosystems." },
  { name:"ARCH Venture Partners",      category:"Deep Tech VC",         amount:"$1.1M", ticker:"ARCH",      programs:5,  why:"Funding synthetic biology, computational genomics, and biotech platform research — sourcing the next generation of deep tech founders before Series A." },
  { name:"CoreWeave",                  category:"GPU Cloud",            amount:"$1.4M", ticker:"CW",        programs:3,  why:"Sponsoring distributed training and robotics simulation research — critical infrastructure for CoreWeave's hyperscale compute platform." },
];

const SEED_BOUNTIES = [
  { id:"B001", title:"Benchmark for Multi-Step Reasoning in Long-Context Models",    sponsor:"Microsoft Research", reward:"$48,000", deadline:"2025-04-30", applicants:19, topic:"Foundation Models",   status:"open" },
  { id:"B002", title:"Efficient Reward Model Training for Scalable RLHF Pipelines",  sponsor:"Andreessen Horowitz",reward:"$65,000", deadline:"2025-05-15", applicants:11, topic:"AI Alignment",       status:"open" },
  { id:"B003", title:"Off-Target Detection Methods for Therapeutic CRISPR Editing",  sponsor:"ARCH Venture Partners",reward:"$55,000",deadline:"2025-06-01", applicants:8,  topic:"Synthetic Biology",  status:"open" },
  { id:"B004", title:"Sim-to-Real Transfer for Dexterous Robotic Manipulation",      sponsor:"CoreWeave",          reward:"$42,000", deadline:"2025-05-31", applicants:14, topic:"Robotics",            status:"open" },
];

const SEED_LAUNCHES = [
  {
    id:"l001", name:"EvalEngine", sector:"AI & Agents", category:"AI Evaluation Infrastructure", stage:"Pre-seed",
    funding:"$1.2M", founded:"2025-01", votes:847, devViews:4820, githubStars:312, investorRegs:9,
    comments:[
      {user:"Dev_R",text:"Finally a drop-in eval layer that works with fine-tuned models. Integrating this week."},
      {user:"AIEng_K",text:"HumanEval support is solid. Would love MMLU multi-shot out of the box."},
    ],
    founders:[{name:"Dr. Priya Nair",ars:7.8,lab:"Stanford HAI"},{name:"Marcus Webb",ars:6.4,lab:"EleutherAI"}],
    papers:["Evaluating Large Language Models Trained on Code"],
    desc:"Automated evaluation pipelines for enterprise LLM deployments. Integrates with HumanEval, MMLU, and custom benchmark suites. 14 enterprise teams in private beta.",
    github:"github.com/evalengine/core", demo:"evalengine.ai",
    tags:["Developer Tools","Benchmarking","Enterprise"], sponsors:["Microsoft Research"],
    rolesOpen:3, rolesFilledViaAthenaX:1, qualityBadge:"Research-Based",
    launchedToday:false, status:"live",
  },
  {
    id:"l002", name:"AxonOS", sector:"AI & Agents", category:"Multi-Agent Orchestration", stage:"Seed",
    funding:"$2.1M", founded:"2024-11", votes:1203, devViews:6140, githubStars:589, investorRegs:14,
    comments:[
      {user:"SWE_M",text:"Deterministic replay alone is worth switching from LangGraph. Incredible DX."},
      {user:"AgentDev",text:"Sub-100ms coordination on 8-agent workflows confirmed. Benchmarks attached."},
      {user:"Infra_T",text:"Kubernetes operator is clean. Production-ready from day one."},
    ],
    founders:[{name:"Dr. Kenji Watanabe",ars:8.1,lab:"Anthropic Alignment Science"},{name:"Sofia Marchetti",ars:7.2,lab:"MIT CSAIL"}],
    papers:["Toolformer: Language Models Can Teach Themselves to Use Tools"],
    desc:"Production-grade multi-agent orchestration runtime. Stateful agents, deterministic replay, and sub-100ms coordination latency. Used in 3 Fortune 500 deployments.",
    github:"github.com/axonos/runtime", demo:"axonos.dev",
    tags:["Autonomous AI Agents","Infrastructure","Developer Tools"], sponsors:["Together AI","CoreWeave"],
    rolesOpen:4, rolesFilledViaAthenaX:2, qualityBadge:"ARS Founder",
    launchedToday:false, status:"live",
  },
  {
    id:"l003", name:"AlignKit", sector:"AI & Agents", category:"AI Safety Tooling", stage:"Pre-seed",
    funding:"$800K", founded:"2025-02", votes:612, devViews:2980, githubStars:234, investorRegs:7,
    comments:[
      {user:"SafetyR",text:"This fills a real gap. Constitutional AI in prod without a PhD required."},
      {user:"ML_Ops",text:"Drop-in integration took 20 minutes. Exactly what the docs promised."},
    ],
    founders:[{name:"Dr. Amara Diallo",ars:7.5,lab:"Anthropic Alignment Science"}],
    papers:["Constitutional AI: Harmlessness from AI Feedback"],
    desc:"Open-source toolkit for implementing Constitutional AI constraints and RLHF pipelines in production. Drop-in safety layer for any transformer-based system.",
    github:"github.com/alignkit/sdk", demo:"alignkit.io",
    tags:["AI Safety","AI Alignment","Open Source"], sponsors:["Hugging Face"],
    rolesOpen:2, rolesFilledViaAthenaX:1, qualityBadge:"Research-Based",
    launchedToday:false, status:"live",
  },
  {
    id:"l004", name:"GenomeForge", sector:"Biotech", category:"Computational Genomics", stage:"Seed",
    funding:"$3.4M", founded:"2024-10", votes:934, devViews:3210, githubStars:178, investorRegs:18,
    comments:[
      {user:"BioInf_L",text:"73% off-target reduction is reproducible. We validated on 4 guide RNAs."},
      {user:"LabDirector",text:"Integration with our existing wet lab pipeline took one sprint."},
    ],
    founders:[{name:"Dr. Layla Ibrahim",ars:8.3,lab:"Broad Institute"},{name:"Dr. Tomas Novak",ars:7.1,lab:"Broad Institute"}],
    papers:["CRISPR-Cas9 Genome Editing: Precision, Efficiency and Therapeutic Applications"],
    desc:"AI-assisted CRISPR guide RNA design platform. Reduces off-target editing rates by 73% versus standard tools. Currently in trials with 4 biotech companies.",
    github:"github.com/genomeforge/design", demo:"genomeforge.bio",
    tags:["Synthetic Biology","Biotech","Drug Discovery"], sponsors:["ARCH Venture Partners"],
    rolesOpen:3, rolesFilledViaAthenaX:2, qualityBadge:"Cohort Graduate",
    launchedToday:false, status:"live",
  },
  {
    id:"l005", name:"DexBot", sector:"Robotics", category:"Robotic Manipulation", stage:"Pre-seed",
    funding:"$1.1M", founded:"2025-01", votes:721, devViews:2640, githubStars:143, investorRegs:11,
    comments:[
      {user:"RobEng",text:"40-minute task generalization claim holds up on our Franka setup."},
      {user:"Warehouse_T",text:"Evaluating for pallet sortation. Early results promising."},
    ],
    founders:[{name:"Dr. Wei Chen",ars:7.9,lab:"CMU Robotics Institute"},{name:"Anya Petrov",ars:6.7,lab:"MIT CSAIL"}],
    papers:["End-to-End Learning for Robotic Manipulation via Diffusion Models"],
    desc:"General-purpose robotic manipulation stack built on diffusion policy. 40-minute setup to new task generalization. Targeting warehouse automation and lab robotics.",
    github:"github.com/dexbot/stack", demo:"dexbot.ai",
    tags:["Robotics","Autonomous Systems","Hardware"], sponsors:["CoreWeave"],
    rolesOpen:3, rolesFilledViaAthenaX:1, qualityBadge:"ARS Founder",
    launchedToday:true, status:"live",
  },
  {
    id:"l006", name:"ReasonFlow", sector:"AI & Agents", category:"Reasoning Infrastructure", stage:"Seed",
    funding:"$1.8M", founded:"2024-10", votes:1541, devViews:7820, githubStars:891, investorRegs:21,
    comments:[
      {user:"ProdEng",text:"23% accuracy improvement matches our A/B test. Shipping to prod this week."},
      {user:"AI_Lead",text:"Finally a framework that treats prompt engineering as a proper optimisation problem."},
      {user:"CTO_S",text:"Integrated in 2 hours. The auto-tuning on multi-step tasks is remarkable."},
    ],
    founders:[{name:"Dr. Yuna Park",ars:8.4,lab:"Stanford HAI"},{name:"Dhruv Mehta",ars:7.1,lab:"Stanford HAI"}],
    papers:["Scaling Laws for Neural Language Models"],
    desc:"Automated chain-of-thought prompt optimization. 23% average accuracy improvement on multi-step benchmarks. 8 enterprise customers.",
    github:"github.com/reasonflow/optimize", demo:"reasonflow.ai",
    tags:["Foundation Models","Developer Tools","Enterprise"], sponsors:["Andreessen Horowitz"],
    rolesOpen:5, rolesFilledViaAthenaX:3, qualityBadge:"Research-Based",
    launchedToday:false, status:"live",
  },
  {
    id:"l007", name:"ProofLayer", sector:"Crypto & DeFi", category:"ZK Proof Infrastructure", stage:"Pre-seed",
    funding:"$900K", founded:"2025-02", votes:889, devViews:5120, githubStars:423, investorRegs:13,
    comments:[
      {user:"ZKDev",text:"Recursive SNARK proof times down 40% vs Circom baseline. Benchmarks in repo."},
      {user:"DeFi_P",text:"EVM-compatible output is the key unlock. Integrating into our rollup this month."},
    ],
    founders:[{name:"Dr. Nadia Hoffmann",ars:7.6,lab:"ETH Zurich"},{name:"Ryo Nakamura",ars:6.8,lab:"ETH Zurich"}],
    papers:["Scaling Laws for Neural Language Models"],
    desc:"Recursive ZK-SNARK proof system with 40% reduced proving time versus Circom. EVM-compatible output. Targeting L2 rollups and private DeFi protocol verification.",
    github:"github.com/prooflayer/core", demo:"prooflayer.xyz",
    tags:["Crypto","ZK Proofs","Developer Tools"], sponsors:["Andreessen Horowitz"],
    rolesOpen:2, rolesFilledViaAthenaX:0, qualityBadge:"ARS Founder",
    launchedToday:true, status:"live",
  },
  {
    id:"l008", name:"FluxNet", sector:"Infrastructure", category:"Distributed ML Scheduling", stage:"Seed",
    funding:"$1.8M", founded:"2024-12", votes:634, devViews:2890, githubStars:267, investorRegs:8,
    comments:[
      {user:"MLInfra",text:"Reduced wasted GPU-hours by 34% in our first week. This is real."},
      {user:"CorewaveEng",text:"Native integration with our cluster scheduler. No config overhead."},
    ],
    founders:[{name:"Dr. Mei Lin",ars:7.3,lab:"MIT CSAIL"},{name:"Arjun Sharma",ars:6.9,lab:"MIT CSAIL"}],
    papers:["Scaling Laws for Neural Language Models"],
    desc:"Intelligent ML workload scheduling for GPU clusters. Reduces idle GPU time by 34%. CoreWeave-native integration. Targeting hyperscale training operators.",
    github:"github.com/fluxnet/scheduler", demo:"fluxnet.dev",
    tags:["Infrastructure","Distributed Systems","MLOps"], sponsors:["CoreWeave","Microsoft Research"],
    rolesOpen:3, rolesFilledViaAthenaX:1, qualityBadge:"Research-Based",
    launchedToday:false, status:"live",
  },
  {
    id:"l009", name:"CarbonTrace", sector:"Climate & Energy", category:"Carbon Intelligence", stage:"Pre-seed",
    funding:"$750K", founded:"2025-02", votes:512, devViews:1840, githubStars:98, investorRegs:9,
    comments:[
      {user:"ClimateEng",text:"Finally a rigorous ML approach to Scope 3 emissions tracking. Integrating with our ERP."},
      {user:"SustainDev",text:"Open methodology and reproducible models. Rare in this space."},
    ],
    founders:[{name:"Dr. Amara Osei",ars:7.1,lab:"MIT CSAIL"},{name:"Lars Eriksson",ars:6.4,lab:"ETH Zurich"}],
    papers:["Scaling Laws for Neural Language Models"],
    desc:"ML-powered carbon accounting platform for enterprise Scope 1-3 emissions. Reproducible methodology, open audit trails, and ERP integration. 6 enterprise pilots.",
    github:"github.com/carbontrace/core", demo:"carbontrace.earth",
    tags:["Climate","Sustainability","Enterprise"], sponsors:["Microsoft Research"],
    rolesOpen:2, rolesFilledViaAthenaX:0, qualityBadge:"ARS Founder",
    launchedToday:false, status:"live",
  },
];

const SEED_MEDIA = [
  { id:"m001", title:"Why Research-Backed Startups Win",                  date:"2025-02-18", type:"Essay", slug:"research-backed-wins",   body:"Most startups die at the idea stage because the idea was never grounded in evidence. Research-backed founders don't have this problem. They've spent years stress-testing their thesis in peer review. This essay argues that research lineage is the most underrated founder credential — and why AthenaX was built to make it visible." },
  { id:"m002", title:"AthenaX Cohort 13 Demo Day Recap",                  date:"2025-01-30", type:"Video", slug:"cohort-13-demo-day",    body:"Full 54-minute recording of AthenaX Cohort 13 Demo Day. Eight teams across AI, robotics, and biotech. Highlights: GenomeForge raised $3.4M from ARCH Venture Partners on demo day. DexBot signed a design partnership with a major logistics company. AxonOS closed a $2.1M seed round from Together AI." },
  { id:"m003", title:"The Robotics Research Moment Is Here",               date:"2025-01-14", type:"Essay", slug:"robotics-research-moment",body:"Diffusion Policy, RT-2, and a wave of CMU and MIT spinouts have shifted robotics from academic project to commercial reality. This essay traces the research lineage behind the current robotics startup surge and why AthenaX is uniquely positioned to be the launch platform for the next generation of robotics companies." },
  { id:"m004", title:"Manifesto: Researchers Should Own Their ARS Score",  date:"2024-12-20", type:"Essay", slug:"own-your-ars",           body:"The current academic credentialing system is broken. H-index scores live in silos. Citation graphs are locked in APIs. Peer review is opaque. AthenaX ARS scores are open, composable, and portable — they follow researchers across institutions, into startups, and back. This is the foundation of a functioning research economy." },
  { id:"m005", title:"Community Call #47 Notes",                           date:"2024-12-05", type:"Log",   slug:"community-call-47",    body:"Notes from AthenaX Community Call #47. Topics: Cohort 13 kickoff across 6 sectors, ARS v3 update (reproducibility bonus metric added), ARCH Venture bounty launch ($55K, CRISPR off-target detection), Terminal v2.1 preview. Attendees: 134." },
  { id:"m006", title:"Research Digest — January 2025",                     date:"2025-01-07", type:"Essay", slug:"digest-jan-2025",       body:"Monthly digest covering significant research published in January 2025. Highlights: diffusion policy updates from CMU Robotics, new scaling law results from Anthropic, EleutherAI's evaluation harness v2.0, and three new synthetic biology papers from the Broad Institute. Curated reading list included." },
  { id:"m007", title:"Research Terminal v3.0: What's New",                 date:"2024-11-28", type:"Log",   slug:"terminal-v3-launch",   body:"AthenaX Research Terminal v3.0 is now live. New features: multi-sector coverage (AI, robotics, biotech, developer tools), live paper ingestion, ARS score trending, and a graph explorer covering 800+ researchers and 4,000+ papers. Subscribers include a16z, ARCH Ventures, Microsoft Research, and six lab teams." },
  { id:"m008", title:"Cohort 13 Demo Day Recap",                           date:"2024-10-22", type:"Video", slug:"cohort-12-recap",       body:"47-minute recording of AthenaX Cohort 13 Demo Day. Five teams presented. ReasonFlow raised $1.8M from a16z on demo day. EvalEngine signed 14 enterprise beta agreements. AlignKit launched open-source and received 2,400 GitHub stars in the first week." },
];

const SEED_LEADERBOARD = [
  { rank:1, name:"Noam Shazeer",    university:"Google / Independent",   lab:"Stanford HAI",               citations:98241, downloads:2100000, votes:14203 },
  { rank:2, name:"Feng Zhang",      university:"Broad Institute",         lab:"Broad Institute",            citations:34102, downloads:412000,  votes:8234  },
  { rank:3, name:"Percy Liang",     university:"Stanford",                lab:"Stanford HAI",               citations:12847, downloads:287000,  votes:4821  },
  { rank:4, name:"Chris Olah",      university:"Anthropic",               lab:"Anthropic Alignment Science",citations:8934,  downloads:198000,  votes:3102  },
  { rank:5, name:"Daniela Rus",     university:"MIT",                     lab:"MIT CSAIL",                  citations:7241,  downloads:156000,  votes:2814  },
];

// ═══════════════════════════════════════════════════════════
// AUTH DATA LAYER
// ═══════════════════════════════════════════════════════════

// DB helpers first — everything else depends on these
const dbRead  = (k, fb=[]) => { try { const v=localStorage.getItem(k); return v?JSON.parse(v):fb; } catch{ return fb; } };
const dbWrite = (k,v) => { try{ localStorage.setItem(k,JSON.stringify(v)); }catch{} };
const dbUid   = (p="id") => `${p}_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;
const dbNow   = () => new Date().toISOString();

const DB_KEYS = { USERS:"ax_users", SESSION:"ax_session", RESEARCHERS:"ax_researchers", PAPERS:"ax_papers", BOUNTIES:"ax_bounties", APPLICATIONS:"ax_applications", SUBSCRIBERS:"ax_subscribers", SEEDED:"ax_seeded_v2" };

const NEWSLETTERS = [
  { id:"weekly-digest",    name:"Weekly Research Digest",     freq:"Every Monday",   desc:"The week's top papers, bounty results, and cohort updates — across AI, robotics, biotech, and developer infrastructure.",         tags:["Research","Bounties","Cohorts"], count:4821 },
  { id:"protocol-briefing",name:"Frontier Technology Brief",  freq:"Every Thursday", desc:"Deep dives for technology teams. Research analysis, compute market breakdowns, and sponsor spotlights across frontier sectors.",  tags:["Infrastructure","Research","Deep Tech"], count:1847 },
  { id:"builder-dispatch", name:"Builder Dispatch",           freq:"Bi-weekly",      desc:"New bounties, open cohort applications, and founder stories from AthenaX cohort graduates.",                                       tags:["Bounties","Cohorts","Founders"],  count:2103 },
];

const subscriberSvc = {
  getAll: () => dbRead(DB_KEYS.SUBSCRIBERS, []),
  isSubscribed: (email, newsletterId) => {
    const subs = dbRead(DB_KEYS.SUBSCRIBERS, []);
    return subs.some(s => s.email === email && s.newsletterId === newsletterId);
  },
  subscribe: (email, newsletterId) => {
    const subs = dbRead(DB_KEYS.SUBSCRIBERS, []);
    if (subs.some(s => s.email === email && s.newsletterId === newsletterId)) return { error: "Already subscribed." };
    dbWrite(DB_KEYS.SUBSCRIBERS, [...subs, { id: dbUid("sub"), email, newsletterId, subscribedAt: dbNow() }]);
    return { ok: true };
  },
  unsubscribe: (email, newsletterId) => {
    const subs = dbRead(DB_KEYS.SUBSCRIBERS, []).filter(s => !(s.email === email && s.newsletterId === newsletterId));
    dbWrite(DB_KEYS.SUBSCRIBERS, subs);
    return { ok: true };
  },
  getByEmail: (email) => dbRead(DB_KEYS.SUBSCRIBERS, []).filter(s => s.email === email),
};

// ═══════════════════════════════════════════════════════════
// FOLLOW + NOTIFICATION SERVICE
// ═══════════════════════════════════════════════════════════

const FOLLOW_KEYS = {
  FOLLOWS:       "ax_follows_v1",
  NOTIFICATIONS: "ax_notifications_v1",
  BOOKMARKS:     "ax_bookmarks_v1",
  VOTES:         "ax_votes_v1",
};

// ── Bookmark service ────────────────────────────────────────────────────
const bookmarkSvc = {
  getAll:       (userId)     => dbRead(FOLLOW_KEYS.BOOKMARKS, []).filter(b => b.userId===userId),
  isBookmarked: (userId, id) => dbRead(FOLLOW_KEYS.BOOKMARKS, []).some(b => b.userId===userId && b.launchId===id),
  count:        (id)         => dbRead(FOLLOW_KEYS.BOOKMARKS, []).filter(b => b.launchId===id).length,
  toggle: (userId, launch) => {
    const all = dbRead(FOLLOW_KEYS.BOOKMARKS, []);
    const idx = all.findIndex(b => b.userId===userId && b.launchId===launch.id);
    if (idx >= 0) { dbWrite(FOLLOW_KEYS.BOOKMARKS, all.filter((_,i)=>i!==idx)); return { saved:false }; }
    dbWrite(FOLLOW_KEYS.BOOKMARKS, [...all, { id:dbUid("bk"), userId, launchId:launch.id, launchName:launch.name, launchSector:launch.sector, savedAt:dbNow() }]);
    return { saved:true };
  },
};

// ── Vote service (persistent per-user) ─────────────────────────────────
const voteSvc = {
  hasVoted: (userId, launchId) => dbRead(FOLLOW_KEYS.VOTES, []).some(v => v.userId===userId && v.launchId===launchId),
  vote: (userId, launchId) => {
    if (voteSvc.hasVoted(userId, launchId)) return { already:true };
    dbWrite(FOLLOW_KEYS.VOTES, [...dbRead(FOLLOW_KEYS.VOTES, []), { userId, launchId, votedAt:dbNow() }]);
    return { ok:true };
  },
};

// follow record: { id, userId, type, targetId, targetName, followedAt }
const followSvc = {
  getAll: (userId) => dbRead(FOLLOW_KEYS.FOLLOWS, []).filter(f => f.userId === userId),

  isFollowing: (userId, type, targetId) =>
    dbRead(FOLLOW_KEYS.FOLLOWS, []).some(f => f.userId===userId && f.type===type && f.targetId===targetId),

  toggle: (userId, type, targetId, targetName) => {
    const all = dbRead(FOLLOW_KEYS.FOLLOWS, []);
    const idx = all.findIndex(f => f.userId===userId && f.type===type && f.targetId===targetId);
    if (idx >= 0) {
      dbWrite(FOLLOW_KEYS.FOLLOWS, all.filter((_,i) => i!==idx));
      return { following: false };
    }
    dbWrite(FOLLOW_KEYS.FOLLOWS, [...all, { id:dbUid("flw"), userId, type, targetId, targetName, followedAt:dbNow() }]);
    notifSvc.generate(userId, type, targetId, targetName);
    return { following: true };
  },

  countFollowers: (type, targetId) =>
    dbRead(FOLLOW_KEYS.FOLLOWS, []).filter(f => f.type===type && f.targetId===targetId).length,
};

// notification record: { id, userId, kind, text, link, read, createdAt }
const notifSvc = {
  getAll:   (userId)     => dbRead(FOLLOW_KEYS.NOTIFICATIONS, []).filter(n => n.userId===userId).slice(-40).reverse(),
  unread:   (userId)     => dbRead(FOLLOW_KEYS.NOTIFICATIONS, []).filter(n => n.userId===userId && !n.read).length,
  markRead: (userId)     => {
    const all = dbRead(FOLLOW_KEYS.NOTIFICATIONS, []).map(n => n.userId===userId ? {...n, read:true} : n);
    dbWrite(FOLLOW_KEYS.NOTIFICATIONS, all);
  },
  markOne:  (id)         => {
    const all = dbRead(FOLLOW_KEYS.NOTIFICATIONS, []).map(n => n.id===id ? {...n, read:true} : n);
    dbWrite(FOLLOW_KEYS.NOTIFICATIONS, all);
  },
  add: (userId, kind, text, link="") => {
    const all = dbRead(FOLLOW_KEYS.NOTIFICATIONS, []);
    dbWrite(FOLLOW_KEYS.NOTIFICATIONS, [...all, { id:dbUid("notif"), userId, kind, text, link, read:false, createdAt:dbNow() }]);
  },
  generate: (userId, type, targetId, targetName) => {
    // Seed a sample notification so the panel feels live on first follow
    const msgs = {
      researcher: `${targetName} published a new paper on AI Alignment.`,
      startup:    `${targetName} is now hiring — 2 new roles posted.`,
      topic:      `3 new papers indexed under "${targetName}" this week.`,
      lab:        `${targetName} launched a new bounty ($45K).`,
      launch:     `${targetName} reached 500 upvotes — trending on AthenaX.`,
    };
    notifSvc.add(userId, type, msgs[type] || `New activity from ${targetName}.`, "");
  },
  // Build personalised feed signals from follows
  getFeedSignals: (userId) => {
    const follows = followSvc.getAll(userId);
    const signals = [];
    follows.forEach(f => {
      if (f.type==="researcher") {
        const papers = SEED_PAPERS.filter(p => p.authors.some(a => a.toLowerCase().includes(f.targetName.split(" ").pop().toLowerCase())));
        papers.slice(0,1).forEach(p => signals.push({ kind:"paper", label:`New paper by ${f.targetName}`, item:p, followType:"researcher" }));
        const launch = SEED_LAUNCHES.find(l => l.founders.some(fn => fn.name===f.targetName));
        if (launch) signals.push({ kind:"launch", label:`${f.targetName} launched a startup`, item:launch, followType:"researcher" });
      }
      if (f.type==="topic") {
        const papers = SEED_PAPERS.filter(p => p.topic.toLowerCase().includes(f.targetId.toLowerCase())).slice(0,2);
        papers.forEach(p => signals.push({ kind:"paper", label:`New in ${f.targetName}`, item:p, followType:"topic" }));
        const bounty = SEED_BOUNTIES.find(b => b.topic.toLowerCase().includes(f.targetId.toLowerCase()));
        if (bounty) signals.push({ kind:"bounty", label:`New bounty in ${f.targetName}`, item:bounty, followType:"topic" });
      }
      if (f.type==="startup"||f.type==="launch") {
        const launch = SEED_LAUNCHES.find(l => l.id===f.targetId);
        if (launch) signals.push({ kind:"launch", label:`Update from ${f.targetName}`, item:launch, followType:"startup" });
      }
      if (f.type==="lab") {
        const papers = SEED_PAPERS.filter(p => p.lab===f.targetName).slice(0,1);
        papers.forEach(p => signals.push({ kind:"paper", label:`New paper from ${f.targetName}`, item:p, followType:"lab" }));
      }
    });
    return signals.slice(0, 8);
  },
};

// ── FollowButton — drop-in component, uses existing btn styles ───────────
const FollowButton = ({ user, type, targetId, targetName, showToast, size="sm" }) => {
  const [following, setFollowing] = useState(() => user ? followSvc.isFollowing(user.id, type, targetId) : false);
  const [count, setCount]         = useState(() => followSvc.countFollowers(type, targetId));

  const toggle = () => {
    if (!user) { showToast("Sign in to follow.", "error"); return; }
    const r = followSvc.toggle(user.id, type, targetId, targetName);
    setFollowing(r.following);
    setCount(c => r.following ? c+1 : Math.max(0,c-1));
    showToast(r.following ? `Following ${targetName}` : `Unfollowed ${targetName}`, r.following ? "success" : "info");
  };

  const cls = following ? `btn btn-ghost btn-${size}` : `btn btn-outline btn-${size}`;
  return (
    <button className={cls} style={following?{background:"#F5D94E"}:{}} onClick={toggle}>
      {following ? "✓ Following" : "+ Follow"}
      {count>0 && <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,marginLeft:4,opacity:0.7}}>{count}</span>}
    </button>
  );
};

// ── BookmarkButton ──────────────────────────────────────────────────────
const BookmarkButton = ({ user, launch, showToast, size="sm", showCount=true }) => {
  const [saved, setSaved]   = useState(() => user ? bookmarkSvc.isBookmarked(user.id, launch.id) : false);
  const [count, setCount]   = useState(() => bookmarkSvc.count(launch.id));
  const toggle = () => {
    if (!user) { showToast("Sign in to bookmark.", "error"); return; }
    const r = bookmarkSvc.toggle(user.id, launch);
    setSaved(r.saved); setCount(c => r.saved ? c+1 : Math.max(0,c-1));
    showToast(r.saved ? `Saved ${launch.name}` : `Removed ${launch.name}`, r.saved?"success":"info");
  };
  return (
    <button className={`btn btn-${saved?"ghost":"outline"} btn-${size}`}
      style={saved?{background:"#F5D94E"}:{}}
      onClick={toggle}>
      {saved?"★":"☆"} {showCount && count>0 && <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,marginLeft:3,opacity:0.7}}>{count}</span>}
    </button>
  );
};

// ── NotificationBell — renders in Navbar ────────────────────────────────
const NotificationBell = ({ user, setPage }) => {
  const [open, setOpen]       = useState(false);
  const [notifs, setNotifs]   = useState([]);
  const [unread, setUnread]   = useState(0);

  useEffect(() => {
    if (!user) return;
    const all = notifSvc.getAll(user.id);
    setNotifs(all);
    setUnread(all.filter(n => !n.read).length);
  }, [user, open]);

  const openPanel = () => {
    if (!user) return;
    setOpen(o => !o);
    if (!open) { notifSvc.markRead(user.id); setUnread(0); }
  };

  if (!user) return null;

  return (
    <div style={{position:"relative"}}>
      <button className="btn btn-ghost btn-sm" onClick={openPanel} style={{padding:"7px 10px",position:"relative"}}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
        </svg>
        {unread>0 && (
          <span style={{position:"absolute",top:2,right:2,width:14,height:14,borderRadius:"50%",background:"#E8323C",color:"#fff",fontSize:8,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",border:"1.5px solid #F2EFE9"}}>
            {unread>9?"9+":unread}
          </span>
        )}
      </button>
      {open && (
        <div style={{position:"absolute",top:"calc(100% + 8px)",right:0,width:320,background:"#F2EFE9",border:"2px solid #1C1C27",borderRadius:12,boxShadow:"5px 5px 0 #1C1C27",zIndex:300}}>
          <div style={{padding:"12px 16px",borderBottom:"1.5px solid #D8D4CC",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{fontFamily:"'Space Mono',monospace",fontSize:11,letterSpacing:"0.06em"}}>NOTIFICATIONS</span>
            <button onClick={()=>setOpen(false)} style={{background:"none",border:"none",cursor:"pointer",fontSize:16,color:"#6B6B7A"}}>×</button>
          </div>
          <div style={{maxHeight:320,overflowY:"auto"}}>
            {notifs.length===0 && (
              <div style={{padding:"20px 16px",fontSize:13,color:"#6B6B7A",fontFamily:"'Space Mono',monospace",textAlign:"center"}}>
                No notifications yet.<br/>Follow researchers to get started.
              </div>
            )}
            {notifs.map(n=>(
              <div key={n.id} style={{padding:"11px 16px",borderBottom:"1px solid #D8D4CC",background:n.read?"transparent":"#FEF3C7",cursor:"pointer"}} onClick={()=>{ notifSvc.markOne(n.id); setPage("launch"); setOpen(false); }}>
                <div style={{fontSize:13,color:"#1C1C27",lineHeight:1.5}}>{n.text}</div>
                <div style={{fontSize:10,fontFamily:"'Space Mono',monospace",color:"#6B6B7A",marginTop:3}}>
                  {n.kind.toUpperCase()} · {new Date(n.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
          <div style={{padding:"10px 16px",borderTop:"1.5px solid #D8D4CC"}}>
            <button className="link-arrow" style={{fontSize:12}} onClick={()=>{ setPage("profile"); setOpen(false); }}>Manage follows →</button>
          </div>
        </div>
      )}
    </div>
  );
};

const SEED_USERS = [
  { id:"user_001", email:"jared@anthropic.com",  password:"demo123",  name:"Jared Kaplan",   role:"researcher", university:"Johns Hopkins",    lab:"Anthropic Alignment Science", avatar:"J", researcherId:"res_001", createdAt:"2024-01-01T00:00:00Z" },
  { id:"user_002", email:"percy@stanford.edu",   password:"demo123",  name:"Percy Liang",    role:"researcher", university:"Stanford",         lab:"Stanford HAI",                avatar:"P", researcherId:"res_002", createdAt:"2024-01-05T00:00:00Z" },
  { id:"user_003", email:"stella@eleuther.ai",   password:"demo123",  name:"Stella Biderman",role:"researcher", university:"EleutherAI",       lab:"EleutherAI",                  avatar:"S", researcherId:"res_003", createdAt:"2024-02-01T00:00:00Z" },
  { id:"user_004", email:"daniela@mit.edu",      password:"demo123",  name:"Daniela Rus",    role:"researcher", university:"MIT",              lab:"MIT CSAIL",                   avatar:"D", researcherId:"res_004", createdAt:"2024-01-10T00:00:00Z" },
  { id:"user_005", email:"feng@broad.mit.edu",   password:"demo123",  name:"Feng Zhang",     role:"researcher", university:"Broad Institute",  lab:"Broad Institute",             avatar:"F", researcherId:"res_005", createdAt:"2023-11-01T00:00:00Z" },
  { id:"user_s01", email:"research@a16z.com",    password:"demo123",  name:"a16z Research",  role:"sponsor",    organization:"Andreessen Horowitz",   avatar:"A", createdAt:"2024-01-01T00:00:00Z" },
  { id:"user_s02", email:"research@msft.com",    password:"demo123",  name:"Microsoft Research",role:"sponsor", organization:"Microsoft Research",   avatar:"M", createdAt:"2024-02-01T00:00:00Z" },
  { id:"user_adm", email:"admin@athenax.io",     password:"admin123", name:"AthenaX Admin",  role:"admin",      avatar:"X", createdAt:"2023-10-01T00:00:00Z" },
];
const SEED_RESEARCHERS = [
  { id:"res_001", userId:"user_001", name:"Jared Kaplan",    university:"Johns Hopkins",   lab:"Anthropic Alignment Science", bio:"Scaling laws, constitutional AI, and RLHF.",          avatar:"J", citations:5102,  peerReviews:24, downloads:134000, votes:2203,  sponsorEndorsements:5, bountyCompletions:3 },
  { id:"res_002", userId:"user_002", name:"Percy Liang",     university:"Stanford",        lab:"Stanford HAI",                bio:"Foundation model evaluation and HELM benchmark.",       avatar:"P", citations:12847, peerReviews:41, downloads:287000, votes:4821,  sponsorEndorsements:8, bountyCompletions:2 },
  { id:"res_003", userId:"user_003", name:"Stella Biderman", university:"EleutherAI",      lab:"EleutherAI",                  bio:"Open LLM training, The Pile, LM Eval Harness.",         avatar:"S", citations:3241,  peerReviews:18, downloads:89400,  votes:1847,  sponsorEndorsements:3, bountyCompletions:4 },
  { id:"res_004", userId:"user_004", name:"Daniela Rus",     university:"MIT",             lab:"MIT CSAIL",                   bio:"Autonomous robots, soft robotics, and field systems.",  avatar:"D", citations:7241,  peerReviews:31, downloads:156000, votes:2814,  sponsorEndorsements:6, bountyCompletions:2 },
  { id:"res_005", userId:"user_005", name:"Feng Zhang",      university:"Broad Institute", lab:"Broad Institute",             bio:"CRISPR genome editing and therapeutic delivery.",        avatar:"F", citations:34102, peerReviews:53, downloads:412000, votes:8234,  sponsorEndorsements:11,bountyCompletions:5 },
];

const initDB = () => {
  if (localStorage.getItem(DB_KEYS.SEEDED)) return;
  dbWrite(DB_KEYS.USERS, SEED_USERS);
  dbWrite(DB_KEYS.RESEARCHERS, SEED_RESEARCHERS);
  dbWrite(DB_KEYS.APPLICATIONS, []);
  localStorage.setItem(DB_KEYS.SEEDED, "1");
};

const calcARS = (r) => {
  if (!r) return 0;
  const s = (r.citations||0)*0.30 + (r.peerReviews||0)*0.25 +
    Math.min((r.downloads||0)/1000,20)*0.15 + Math.min((r.votes||0)/100,20)*0.15 +
    (r.sponsorEndorsements||0)*0.10 + (r.bountyCompletions||0)*0.05;
  return Math.min(10, parseFloat(s.toFixed(1)));
};

// ── Launch ranking score (weighted signals) ────────────────────────────
const calcLaunchScore = (l) =>
  (l.votes        ||0) * 0.40 +
  (l.devViews     ||0) * 0.0004 +  // scale devViews (thousands) to match vote range
  (l.githubStars  ||0) * 0.20 +
  (l.investorRegs ||0) * 2.00 +    // high signal weight
  (l.papers?.length||0) * 5.00;    // research depth bonus


const authSvc = {
  getSession: () => { const s=dbRead(DB_KEYS.SESSION,null); if(!s?.userId) return null; return dbRead(DB_KEYS.USERS).find(u=>u.id===s.userId)||null; },
  login: (email,password) => { const user=dbRead(DB_KEYS.USERS).find(u=>u.email===email&&u.password===password); if(!user) return {error:"Invalid email or password."}; dbWrite(DB_KEYS.SESSION,{userId:user.id,loginAt:dbNow()}); return {user}; },
  logout: () => localStorage.removeItem(DB_KEYS.SESSION),
  register: (data) => {
    const users=dbRead(DB_KEYS.USERS);
    if(users.find(u=>u.email===data.email)) return {error:"An account with this email already exists."};
    const user={id:dbUid("user"),...data,avatar:data.name?.charAt(0).toUpperCase()||"?",createdAt:dbNow()};
    dbWrite(DB_KEYS.USERS,[...users,user]);
    if(data.role==="researcher"){
      const rs=dbRead(DB_KEYS.RESEARCHERS);
      dbWrite(DB_KEYS.RESEARCHERS,[...rs,{id:dbUid("res"),userId:user.id,name:data.name,university:data.university||"",lab:data.lab||"",bio:data.bio||"",avatar:user.avatar,citations:0,peerReviews:0,downloads:0,votes:0,sponsorEndorsements:0,bountyCompletions:0}]);
    }
    dbWrite(DB_KEYS.SESSION,{userId:user.id,loginAt:dbNow()});
    return {user};
  },
  updateProfile: (userId,updates) => {
    const users=dbRead(DB_KEYS.USERS).map(u=>u.id===userId?{...u,...updates,updatedAt:dbNow()}:u);
    dbWrite(DB_KEYS.USERS,users);
    const updated=users.find(u=>u.id===userId);
    if(updated?.role==="researcher"){const rs=dbRead(DB_KEYS.RESEARCHERS);const ri=rs.findIndex(r=>r.userId===userId);if(ri>=0){["name","bio","university","lab"].forEach(k=>{if(updates[k]!==undefined)rs[ri][k]=updates[k];});dbWrite(DB_KEYS.RESEARCHERS,rs);}}
    return updated;
  },
  getResearcher: (userId) => dbRead(DB_KEYS.RESEARCHERS).find(r=>r.userId===userId)||null,
  getPapersByUser: (userId) => SEED_PAPERS.filter(p=>(p.authorIds||[]).includes(userId)),
  getApplications: (userId) => dbRead(DB_KEYS.APPLICATIONS).filter(a=>a.userId===userId),
  DEMO_ACCOUNTS: [
    {label:"Researcher — Dr. Yuki Tanaka",  email:"yuki@mit.edu",        password:"demo123"},
    {label:"Researcher — Demis Hassabis",   email:"demis@deepmind.com",  password:"demo123"},
    {label:"Sponsor — a16z Research",        email:"research@a16z.com",   password:"demo123"},
    {label:"Admin",                         email:"admin@athenax.io",    password:"admin123"},
  ],
};

// ═══════════════════════════════════════════════════════════
// GLOBAL STYLES
// ═══════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════
// SEO UTILITIES
// ═══════════════════════════════════════════════════════════
const toSlug = (str) => str.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

const SEOMeta = ({ title, description, type="website", image="" }) => {
  useEffect(() => {
    document.title = title;
    const setMeta = (name, content, prop=false) => {
      const sel = prop ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(sel);
      if (!el) { el=document.createElement("meta"); prop?el.setAttribute("property",name):el.setAttribute("name",name); document.head.appendChild(el); }
      el.setAttribute("content", content);
    };
    setMeta("description", description);
    setMeta("og:title",       title,       true);
    setMeta("og:description", description, true);
    setMeta("og:type",        type,        true);
    if(image) setMeta("og:image", image, true);
    return () => { document.title = "AthenaX — Where New Products Begin"; };
  }, [title, description]);
  return null;
};

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Space Grotesk', sans-serif;
      background-color: #F2EFE9;
      color: #1C1C27;
      min-height: 100vh;
    }

    /* Grain texture overlay */
    body::after {
      content: '';
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9998;
      opacity: 0.035;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    /* ── Scrollbar ── */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #F2EFE9; }
    ::-webkit-scrollbar-thumb { background: #1C1C27; border-radius: 3px; }

    /* ── Typography ── */
    h1, h2, h3, h4 { font-family: 'Space Grotesk', sans-serif; font-weight: 700; color: #1C1C27; line-height: 1.1; letter-spacing: -0.02em; }

    /* ── Mono ── */
    .mono { font-family: 'Space Mono', monospace; }

    /* ── Layout ── */
    .page-wrap { max-width: 1280px; margin: 0 auto; padding: 0 40px; }
    @media(max-width:768px) { .page-wrap { padding: 0 20px; } }

    /* ── Navbar ── */
    .navbar {
      position: sticky; top: 0; z-index: 100;
      background: #F2EFE9;
      border-bottom: 2px solid #1C1C27;
      height: 68px;
      display: flex; align-items: center;
    }
    .navbar-inner {
      display: flex; align-items: center; justify-content: space-between;
      width: 100%; max-width: 1280px; margin: 0 auto; padding: 0 40px;
    }
    .nav-logo {
      display: flex; align-items: center; gap: 10px;
      font-weight: 700; font-size: 18px; color: #1C1C27;
      cursor: pointer; text-decoration: none; border: none; background: none;
    }
    .nav-logo svg { width: 28px; height: 28px; }
    .nav-links { display: flex; align-items: center; gap: 8px; }
    .nav-link {
      padding: 7px 18px; font-size: 15px; font-weight: 500; color: #1C1C27;
      background: none; border: none; cursor: pointer; border-radius: 999px;
      transition: all 0.1s;
    }
    .nav-link:hover { background: rgba(28,28,39,0.07); }
    .nav-link.active {
      background: #F5D94E; border: 2px solid #1C1C27;
      font-weight: 600; box-shadow: 2px 2px 0px #1C1C27;
    }
    .nav-link.active:hover { transform: translate(1px,1px); box-shadow: 1px 1px 0 #1C1C27; }
    .nav-right { display: flex; align-items: center; gap: 10px; }

    /* ── Buttons ── */
    .btn {
      display: inline-flex; align-items: center; gap: 6px;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 15px; font-weight: 600;
      border-radius: 10px; cursor: pointer;
      transition: all 0.1s ease; border: 2px solid #1C1C27;
      padding: 10px 22px; white-space: nowrap;
    }
    .btn-primary { background: #E8323C; color: #fff; box-shadow: 4px 4px 0 #1C1C27; }
    .btn-primary:hover { box-shadow: none; transform: translate(4px,4px); }
    .btn-outline { background: #fff; color: #1C1C27; box-shadow: 4px 4px 0 #1C1C27; }
    .btn-outline:hover { box-shadow: none; transform: translate(4px,4px); }
    .btn-ghost { background: transparent; color: #1C1C27; box-shadow: 3px 3px 0 #1C1C27; }
    .btn-ghost:hover { box-shadow: none; transform: translate(3px,3px); }
    .btn-sm { padding: 7px 16px; font-size: 13px; border-radius: 8px; box-shadow: 3px 3px 0 #1C1C27; }
    .btn-sm:hover { box-shadow: none; transform: translate(3px,3px); }

    /* ── Window Cards ── */
    .window-card {
      border: 2px solid #1C1C27;
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 5px 5px 0 #1C1C27;
      background: transparent;
    }
    .window-titlebar {
      display: flex; align-items: center; gap: 6px;
      padding: 9px 14px;
      background: #F2EFE9;
      border-bottom: 2px solid #1C1C27;
    }
    .dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }
    .dot-r { background: #E8323C; }
    .dot-y { background: #F5D94E; }
    .dot-g { background: #4CAF50; }
    .titlebar-label {
      font-family: 'Space Mono', monospace;
      font-size: 10px; font-weight: 400;
      letter-spacing: 0.07em; text-transform: uppercase;
      color: #1C1C27; margin-left: 6px;
    }
    .window-body { background: #fff; padding: 28px 30px; }
    .window-body-blue   { background: #EAF0F6; }
    .window-body-yellow { background: #F9F5DC; }
    .window-body-cream  { background: #F2EFE9; }

    /* ── Path Badge ── */
    .path-badge {
      display: inline-block;
      font-family: 'Space Mono', monospace;
      font-size: 11px; letter-spacing: 0.05em;
      color: #1C1C27; background: #F2EFE9;
      border: 1.5px solid #1C1C27; border-radius: 6px;
      padding: 4px 11px; margin-bottom: 18px;
    }

    /* ── Feature Tags ── */
    .ftag {
      display: inline-block;
      font-size: 12px; font-weight: 500;
      color: #1C1C27; background: #F2EFE9;
      border: 1.5px solid #1C1C27; border-radius: 6px;
      padding: 4px 10px;
    }

    /* ── Topic Pill ── */
    .topic-pill {
      display: inline-block;
      font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
      color: #1C1C27; background: #F5D94E;
      border: 1.5px solid #1C1C27; border-radius: 999px;
      padding: 3px 10px;
    }

    /* ── Status Badge ── */
    .status-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: #F2EFE9; border: 1.5px solid #1C1C27;
      border-radius: 999px; padding: 5px 14px;
      font-size: 11px; font-weight: 700;
      letter-spacing: 0.07em; text-transform: uppercase; color: #1C1C27;
      margin-bottom: 28px;
    }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; background: #4CAF50; animation: pulse 2s infinite; }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.35} }

    /* ── Section Divider ── */
    .divider { height: 1px; background: #D8D4CC; border: none; margin: 28px 0 44px; }
    .divider-sm { height: 1px; background: #D8D4CC; border: none; margin: 18px 0 14px; }

    /* ── Archive Rows ── */
    .archive-row {
      display: flex; align-items: center; gap: 18px;
      padding: 18px 22px;
      background: #fff; border: 2px solid #1C1C27; border-radius: 12px;
      margin-bottom: 10px; cursor: pointer; transition: all 0.1s;
    }
    .archive-row:hover { box-shadow: 4px 4px 0 #1C1C27; transform: translate(-2px,-2px); }
    .archive-row:hover .archive-title { color: #E8323C; }
    .archive-row.active { box-shadow: 4px 4px 0 #1C1C27; transform: translate(-2px,-2px); }
    .archive-row.active .archive-title { color: #E8323C; }
    .archive-icon {
      width: 42px; height: 42px; border-radius: 8px; border: 1.5px solid #1C1C27;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 16px;
    }
    .archive-title { font-size: 16px; font-weight: 700; color: #1C1C27; transition: color 0.1s; }
    .archive-meta { font-size: 12px; color: #6B6B7A; margin-top: 2px; }

    /* ── Link arrow ── */
    .link-arrow { font-size: 14px; font-weight: 600; color: #1C1C27; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; border: none; background: none; padding: 0; }
    .link-arrow:hover { color: #E8323C; }

    /* ── Icon tiles ── */
    .icon-tile { width: 60px; height: 60px; border-radius: 12px; border: 2px solid #1C1C27; display: flex; align-items: center; justify-content: center; font-size: 26px; margin-bottom: 18px; }
    .icon-tile-green  { background: #D4EDDA; }
    .icon-tile-yellow { background: #FEF3C7; }
    .icon-tile-pink   { background: #F5DDE0; }
    .icon-tile-blue   { background: #DBEAFE; }

    /* ── Footer ── */
    .footer { background: #F2EFE9; border-top: 2px solid #1C1C27; padding: 56px 40px 28px; margin-top: 100px; }
    .footer-inner { max-width: 1280px; margin: 0 auto; display: flex; justify-content: space-between; align-items: flex-start; gap: 40px; flex-wrap: wrap; }
    .footer-brand { font-size: 26px; font-weight: 700; color: #1C1C27; margin-bottom: 8px; }
    .footer-tagline { font-size: 14px; color: #1C1C27; line-height: 1.6; }
    .footer-col-label { font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #1C1C27; margin-bottom: 14px; }
    .footer-link { font-size: 14px; color: #1C1C27; cursor: pointer; display: block; margin-bottom: 9px; background: none; border: none; padding: 0; text-align: left; }
    .footer-link:hover { color: #E8323C; }
    .footer-legal { font-family: 'Space Mono', monospace; font-size: 11px; color: #6B6B7A; text-align: center; margin-top: 44px; padding-top: 22px; border-top: 1px solid #D8D4CC; letter-spacing: 0.04em; }

    /* ── Toast ── */
    .toast-wrap { position: fixed; bottom: 28px; right: 28px; z-index: 9999; display: flex; flex-direction: column; gap: 10px; }
    .toast {
      display: flex; align-items: center; gap: 12px;
      background: #1C1C27; color: #fff;
      border-radius: 10px; padding: 13px 18px;
      font-size: 14px; font-weight: 500;
      box-shadow: 4px 4px 0 rgba(0,0,0,0.2);
      animation: slideIn 0.2s ease;
    }
    @keyframes slideIn { from{transform:translateX(60px);opacity:0} to{transform:translateX(0);opacity:1} }
    .toast-success .toast-dot { color: #4CAF50; }
    .toast-error   .toast-dot { color: #E8323C; }
    .toast-info    .toast-dot { color: #F5D94E; }

    /* ── Modal ── */
    .modal-overlay { position: fixed; inset: 0; background: rgba(28,28,39,0.55); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; }
    .modal-box { background: #F2EFE9; border: 2px solid #1C1C27; border-radius: 14px; box-shadow: 8px 8px 0 #1C1C27; width: 100%; max-width: 500px; overflow: hidden; }
    .modal-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 22px; border-bottom: 2px solid #1C1C27; background: #F2EFE9; }
    .modal-title { font-size: 16px; font-weight: 700; }
    .modal-body { padding: 24px 22px; }
    .modal-close { background: none; border: none; cursor: pointer; font-size: 20px; color: #1C1C27; line-height: 1; }

    /* ── Form inputs ── */
    .inp {
      width: 100%; padding: 10px 13px;
      font-family: 'Space Grotesk', sans-serif; font-size: 14px;
      background: #fff; border: 2px solid #1C1C27; border-radius: 8px;
      outline: none; color: #1C1C27; margin-top: 5px;
      transition: box-shadow 0.1s;
    }
    .inp:focus { box-shadow: 3px 3px 0 #1C1C27; }
    .inp-label { font-size: 12px; font-weight: 600; letter-spacing: 0.04em; color: #6B6B7A; text-transform: uppercase; display: block; }
    .inp-error { font-size: 12px; color: #E8323C; margin-top: 6px; font-weight: 500; }
    .inp-group { margin-bottom: 16px; }
    select.inp { cursor: pointer; }

    /* ── ARS bar ── */
    .ars-bar-bg { height: 8px; background: #D8D4CC; border-radius: 4px; overflow: hidden; }
    .ars-bar-fill { height: 100%; background: #E8323C; border-radius: 4px; transition: width 0.4s ease; }

    /* ── Stat card ── */
    .stat-card { background: #fff; border: 2px solid #1C1C27; border-radius: 10px; padding: 18px 20px; }
    .stat-label { font-family: 'Space Mono', monospace; font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: #6B6B7A; margin-bottom: 6px; }
    .stat-value { font-size: 26px; font-weight: 700; color: #1C1C27; }
    .stat-sub { font-size: 12px; color: #6B6B7A; margin-top: 3px; }

    /* ── Grid helpers ── */
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
    @media(max-width:900px) { .grid-3 { grid-template-columns: 1fr 1fr; } .grid-4 { grid-template-columns: 1fr 1fr; } }
    @media(max-width:640px) { .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; } }

    /* ── Section spacing ── */
    .section { padding: 72px 0; }

    /* ── Leaderboard ── */
    .lb-row { display: flex; align-items: center; gap: 14px; padding: 14px 18px; border-bottom: 1px solid #D8D4CC; }
    .lb-row:last-child { border-bottom: none; }
    .lb-rank { font-family: 'Space Mono', monospace; font-size: 13px; font-weight: 700; width: 24px; color: #6B6B7A; }
    .lb-rank.gold { color: #E8323C; }
    .lb-avatar { width: 36px; height: 36px; border-radius: 50%; background: #F5D94E; border: 2px solid #1C1C27; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; flex-shrink: 0; }
    .lb-name { font-weight: 600; font-size: 14px; }
    .lb-meta { font-size: 12px; color: #6B6B7A; }
    .lb-ars { font-family: 'Space Mono', monospace; font-size: 14px; font-weight: 700; color: #E8323C; margin-left: auto; }

    /* ── Canvas graph ── */
    canvas { display: block; }

    /* ── Docs sidebar ── */
    .docs-sidebar { width: 220px; flex-shrink: 0; }
    .docs-sidebar-link { display: block; padding: 9px 14px; font-size: 14px; font-weight: 500; color: #1C1C27; cursor: pointer; border-radius: 8px; border: none; background: none; width: 100%; text-align: left; transition: background 0.1s; }
    .docs-sidebar-link:hover { background: rgba(28,28,39,0.07); }
    .docs-sidebar-link.active { background: #F5D94E; font-weight: 600; border: 1.5px solid #1C1C27; }
    .docs-layout { display: flex; gap: 48px; }
    .docs-content { flex: 1; min-width: 0; }

    /* ── Spinner ── */
    @keyframes spin { to{ transform:rotate(360deg); } }
    .spinner { display: inline-block; width: 16px; height: 16px; border: 2px solid #D8D4CC; border-top-color: #1C1C27; border-radius: 50%; animation: spin 0.6s linear infinite; }

    /* ── Responsive nav ── */
    @media(max-width:768px) {
      .nav-links { display: none; }
      .footer-inner { flex-direction: column; }
      .docs-layout { flex-direction: column; }
      .docs-sidebar { width: 100%; }
    }
  `}</style>
);

// ═══════════════════════════════════════════════════════════
// ICON REGISTRY — /components/icons.jsx
// All product icons as pure SVG. Consistent 24×24 viewBox,
// 2px stroke, round joins/caps — matches Lucide visual language.
// Container sizing/colors stay in .icon-tile CSS (unchanged).
// ═══════════════════════════════════════════════════════════

// Research Labs — flask / beaker silhouette
const IconLabs = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 3h6"/>
    <path d="M9 3v6l-4 9a1 1 0 0 0 .9 1.45h12.2A1 1 0 0 0 21 18l-4-9V3"/>
    <line x1="6.5" y1="14" x2="17.5" y2="14"/>
  </svg>
);

// Universities — columned building / institution
const IconUniversities = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18"/>
    <path d="M3 10h18"/>
    <path d="M5 10V6l7-3 7 3v4"/>
    <rect x="5" y="10" width="4" height="11"/>
    <rect x="10" y="10" width="4" height="11"/>
    <rect x="15" y="10" width="4" height="11"/>
  </svg>
);

// Protocol Sponsors — network nodes / hexagonal links
const IconSponsors = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="5"  r="2"/>
    <circle cx="5"  cy="19" r="2"/>
    <circle cx="19" cy="19" r="2"/>
    <line x1="12" y1="7"  x2="5"  y2="17"/>
    <line x1="12" y1="7"  x2="19" y2="17"/>
    <line x1="7"  y1="19" x2="17" y2="19"/>
  </svg>
);

// Talent Marketplace — person with upward arrow / pipeline
const IconTalent = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="7" r="3"/>
    <path d="M3 21v-2a4 4 0 0 1 4-4h4"/>
    <path d="M16 18l3-3 3 3"/>
    <line x1="19" y1="21" x2="19" y2="15"/>
  </svg>
);

// Researchers (home page) — graduation cap / diploma
const IconResearchers = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>
  </svg>
);

// Protocols (home page) — circuit / hex node
const IconProtocols = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 19.5 6 19.5 14 12 18 4.5 14 4.5 6"/>
    <line x1="12" y1="2"  x2="12" y2="18"/>
    <line x1="4.5" y1="6"  x2="19.5" y2="14"/>
    <line x1="19.5" y1="6"  x2="4.5" y2="14"/>
  </svg>
);

// Builders (home page) — wrench + code bracket
const IconBuilders = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/>
    <polyline points="8 6 2 12 8 18"/>
    <line x1="12" y1="4" x2="12" y2="20" strokeDasharray="2 2"/>
  </svg>
);

// Sponsored Programs — document + dollar / contract
const IconSponsoredPrograms = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="9" y1="13" x2="15" y2="13"/>
    <line x1="9" y1="17" x2="12" y2="17"/>
  </svg>
);

// Research Bounties — target crosshair
const IconBounties = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <circle cx="12" cy="12" r="5"/>
    <circle cx="12" cy="12" r="1" fill={color}/>
    <line x1="12" y1="2"  x2="12" y2="7"/>
    <line x1="12" y1="17" x2="12" y2="22"/>
    <line x1="2"  y1="12" x2="7"  y2="12"/>
    <line x1="17" y1="12" x2="22" y2="12"/>
  </svg>
);

// Builder Cohort Fees — layered stages / pipeline
const IconCohortFees = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
    <path d="M2 12l10 5 10-5"/>
    <path d="M2 17l10 5 10-5"/>
  </svg>
);

// Terminal Subscriptions — terminal prompt / monitor
const IconTerminal = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <polyline points="8 9 4 12 8 15"/>
    <line x1="12" y1="15" x2="20" y2="15"/>
  </svg>
);

// Talent Placement — person + checkmark / confirmed hire
const IconTalentPlacement = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
    <polyline points="16 11 17.5 13 21 10"/>
  </svg>
);

// Startup Equity — chart trending up / investment growth
const IconStartupEquity = ({ size=26, color="#1C1C27" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
);

// Labs row icon (small, 42×42 archive-icon context) — same flask
const IconLabsSmall = ({ color="#1C1C27" }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 3h6"/>
    <path d="M9 3v6l-4 9a1 1 0 0 0 .9 1.45h12.2A1 1 0 0 0 21 18l-4-9V3"/>
    <line x1="6.5" y1="14" x2="17.5" y2="14"/>
  </svg>
);

// Talent row icon (small, 42×42 archive-icon context)
const IconTalentSmall = ({ color="#1C1C27" }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="7" r="3"/>
    <path d="M3 21v-2a4 4 0 0 1 4-4h4"/>
    <path d="M16 18l3-3 3 3"/>
    <line x1="19" y1="21" x2="19" y2="15"/>
  </svg>
);

// Paper document icon (small, used in profile page)
const IconPaperSmall = ({ color="#1C1C27" }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="9" y1="13" x2="15" y2="13"/>
    <line x1="9" y1="17" x2="12" y2="17"/>
  </svg>
);

// Briefcase icon (small, used in talent page rows)
const IconBriefcaseSmall = ({ color="#1C1C27" }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2"/>
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
    <line x1="12" y1="12" x2="12" y2="16"/>
    <line x1="8"  y1="14" x2="16" y2="14"/>
  </svg>
);

// Funding page icon lookup — maps label key → icon component
const FUNDING_ICONS = {
  SPONSORED_PROGRAMS: IconSponsoredPrograms,
  BOUNTIES:           IconBounties,
  COHORT_FEES:        IconCohortFees,
  TERMINAL_SUBS:      IconTerminal,
  TALENT_PLACEMENT:   IconTalentPlacement,
  STARTUP_EQUITY:     IconStartupEquity,
};

// ═══════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ═══════════════════════════════════════════════════════════

const Logo = ({ onClick }) => (
  <button className="nav-logo" onClick={onClick}>
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="28" height="28" rx="6" fill="#1C1C27"/>
      <path d="M7 14C7 10.134 10.134 7 14 7C17.866 7 21 10.134 21 14C21 17.866 17.866 21 14 21C10.134 21 7 17.866 7 14Z" stroke="#F2EFE9" strokeWidth="2"/>
      <path d="M10 14C10 12.343 11.343 11 13 11H15C16.657 11 18 12.343 18 14C18 15.657 16.657 17 15 17H13C11.343 17 10 15.657 10 14Z" fill="#F5D94E"/>
    </svg>
    AthenaX
  </button>
);

const TrafficLights = () => (
  <div style={{display:"flex",gap:5}}>
    <div className="dot dot-r"/>
    <div className="dot dot-y"/>
    <div className="dot dot-g"/>
  </div>
);

const WindowCard = ({ label, bodyClass="window-body", children, style={} }) => (
  <div className="window-card" style={style}>
    <div className="window-titlebar">
      <TrafficLights/>
      <span className="titlebar-label">{label}</span>
    </div>
    <div className={bodyClass}>{children}</div>
  </div>
);

const Toast = ({ msg, onClose }) => {
  useEffect(()=>{ const t=setTimeout(onClose,3500); return ()=>clearTimeout(t); },[]);
  const icon = msg.type==="success" ? "●" : msg.type==="error" ? "●" : "●";
  return (
    <div className={`toast toast-${msg.type}`}>
      <span className="toast-dot">{icon}</span>
      <span>{msg.text}</span>
      <button onClick={onClose} style={{marginLeft:"auto",background:"none",border:"none",color:"#fff",cursor:"pointer",fontSize:16,lineHeight:1}}>×</button>
    </div>
  );
};

const Modal = ({ title, onClose, children }) => (
  <div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div className="modal-box">
      <div className="modal-header">
        <div className="window-titlebar" style={{border:"none",padding:0,background:"none",flex:1}}>
          <TrafficLights/>
          <span className="titlebar-label" style={{marginLeft:8}}>{title}</span>
        </div>
        <button className="modal-close" onClick={onClose}>×</button>
      </div>
      <div className="modal-body">{children}</div>
    </div>
  </div>
);

const StatCard = ({ label, value, sub="" }) => (
  <div className="stat-card">
    <div className="stat-label">{label}</div>
    <div className="stat-value">{value}</div>
    {sub && <div className="stat-sub">{sub}</div>}
  </div>
);

// ═══════════════════════════════════════════════════════════
// LOGIN MODAL
// ═══════════════════════════════════════════════════════════
const LoginModal = ({ onClose, onSuccess, showToast }) => {
  const [email,setEmail] = useState("");
  const [pw,setPw] = useState("");
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");

  const submit = () => {
    if(!email||!pw){setError("Please fill in all fields.");return;}
    setLoading(true); setError("");
    setTimeout(()=>{
      const r=authSvc.login(email,pw); setLoading(false);
      if(r.error){setError(r.error);return;}
      onSuccess(r.user); onClose(); showToast(`Welcome back, ${r.user.name.split(" ")[0]}!`,"success");
    },400);
  };

  return (
    <Modal title="SIGN_IN.SYS" onClose={onClose}>
      <div className="inp-group">
        <label className="inp-label">Email</label>
        <input className="inp" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@university.edu" onKeyDown={e=>e.key==="Enter"&&submit()}/>
      </div>
      <div className="inp-group">
        <label className="inp-label">Password</label>
        <input className="inp" type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&submit()}/>
      </div>
      {error && <div className="inp-error">{error}</div>}
      <button className="btn btn-primary" style={{width:"100%",marginTop:8,justifyContent:"center"}} onClick={submit} disabled={loading}>
        {loading ? <span className="spinner"/> : "Sign In →"}
      </button>
      <hr className="divider-sm" style={{margin:"18px 0 12px"}}/>
      <div style={{fontSize:11,color:"#6B6B7A",fontFamily:"'Space Mono',monospace",marginBottom:8,letterSpacing:"0.04em"}}>DEMO ACCOUNTS</div>
      {authSvc.DEMO_ACCOUNTS.map(a=>(
        <button key={a.email} className="btn btn-ghost btn-sm" style={{width:"100%",marginBottom:6,justifyContent:"flex-start",fontSize:12}}
          onClick={()=>{setEmail(a.email);setPw(a.password);}}>
          {a.label}
        </button>
      ))}
    </Modal>
  );
};

// ═══════════════════════════════════════════════════════════
// REGISTER MODAL
// ═══════════════════════════════════════════════════════════
const RegisterModal = ({ onClose, onSuccess, showToast }) => {
  const [step,setStep] = useState(1);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");
  const [form,setForm] = useState({name:"",email:"",password:"",confirm:"",role:"researcher",university:"",lab:"",bio:"",organization:""});
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));

  const step1ok = () => {
    if(!form.name.trim()) return "Name is required.";
    if(!form.email.includes("@")) return "Valid email required.";
    if(form.password.length<6) return "Password must be 6+ characters.";
    if(form.password!==form.confirm) return "Passwords do not match.";
    return null;
  };

  const submit = () => {
    if(step===1){setStep(2);return;}
    if(step===2){const e=step1ok();if(e){setError(e);return;}setError("");setStep(3);return;}
    if(step<3) return;
    setLoading(true); setError("");
    setTimeout(()=>{
      const r=authSvc.register({name:form.name.trim(),email:form.email.trim(),password:form.password,role:form.role,university:form.university,lab:form.lab,bio:form.bio,organization:form.organization});
      setLoading(false);
      if(r.error){setError(r.error);return;}
      onSuccess(r.user); onClose(); showToast(`Welcome to AthenaX, ${r.user.name.split(" ")[0]}!`,"success");
      if(r.user.role==="researcher") setTimeout(()=>window.dispatchEvent(new CustomEvent("athenax-navigate",{detail:"researcher-onboarding"})),300);
    },500);
  };

  return (
    <Modal title="JOIN_NETWORK.SYS" onClose={onClose}>
      <div style={{fontSize:11,fontFamily:"'Space Mono',monospace",color:"#6B6B7A",marginBottom:16,letterSpacing:"0.04em"}}>STEP {step} OF 3</div>
      {step===1 ? (<>
        {/* Step 1: Role selection */}
        <div style={{fontSize:13,color:"#6B6B7A",marginBottom:16}}>Choose your role — this sets up your AthenaX experience.</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
          {[
            {r:"researcher", icon:"🎓", label:"Researcher",  sub:"Build ARS score, earn bounties, launch startups"},
            {r:"founder",    icon:"🚀", label:"Founder",     sub:"Launch your product, attract users and investors"},
            {r:"investor",   icon:"💼", label:"Investor",    sub:"Access Terminal, discover founders early"},
            {r:"sponsor",    icon:"⚡", label:"Company",     sub:"Post roles, sponsor research, list products"},
            {r:"developer",  icon:"⌨", label:"Developer",   sub:"Browse launches, bookmark products, follow topics"},
          ].map(opt=>(
            <button key={opt.r} onClick={()=>setForm(f=>({...f,role:opt.r}))}
              style={{padding:"12px",border:`2px solid ${form.role===opt.r?"#E8323C":"#1C1C27"}`,borderRadius:10,background:form.role===opt.r?"#FEF3C7":"#fff",cursor:"pointer",textAlign:"left",boxShadow:form.role===opt.r?"3px 3px 0 #E8323C":"none"}}>
              <div style={{fontSize:18,marginBottom:4}}>{opt.icon}</div>
              <div style={{fontSize:13,fontWeight:700}}>{opt.label}</div>
              <div style={{fontSize:11,color:"#6B6B7A",lineHeight:1.4}}>{opt.sub}</div>
            </button>
          ))}
        </div>
      </>) : step===2 ? (<>
        <div className="inp-group"><label className="inp-label">Full Name</label><input className="inp" value={form.name} onChange={set("name")} placeholder="Dr. Jane Smith"/></div>
        <div className="inp-group"><label className="inp-label">Email</label><input className="inp" type="email" value={form.email} onChange={set("email")} placeholder="jane@university.edu"/></div>
        <div className="inp-group"><label className="inp-label">Password</label><input className="inp" type="password" value={form.password} onChange={set("password")} placeholder="6+ characters"/></div>
        <div className="inp-group"><label className="inp-label">Confirm Password</label><input className="inp" type="password" value={form.confirm} onChange={set("confirm")} placeholder="Repeat password"/></div>
      </>) : (<>
        <div className="inp-group">
          <label className="inp-label">I am a</label>
          <select className="inp" value={form.role} onChange={set("role")}>
            <option value="researcher">Researcher</option>
            <option value="sponsor">Company / Sponsor</option>
            <option value="builder">Builder</option>
          </select>
        </div>
        {form.role==="researcher" && <>
          <div className="inp-group"><label className="inp-label">University</label><input className="inp" value={form.university} onChange={set("university")} placeholder="MIT, Oxford, Stanford…"/></div>
          <div className="inp-group"><label className="inp-label">Research Lab</label><input className="inp" value={form.lab} onChange={set("lab")} placeholder="Your lab or group"/></div>
          <div className="inp-group"><label className="inp-label">Bio</label><textarea className="inp" value={form.bio} onChange={set("bio")} placeholder="Brief research focus…" rows={3}/></div>
        </>}
        {(form.role==="sponsor"||form.role==="builder") && <div className="inp-group"><label className="inp-label">Organization</label><input className="inp" value={form.organization} onChange={set("organization")} placeholder="Protocol / company name"/></div>}
      </>)}
      {error && <div className="inp-error">{error}</div>}
      <div style={{display:"flex",gap:10,marginTop:10}}>
        {step>1 && <button className="btn btn-ghost" onClick={()=>{setStep(s=>s-1);setError("");}}>← Back</button>}
        <button className="btn btn-primary" style={{flex:1,justifyContent:"center"}} onClick={submit} disabled={loading}>
          {loading ? <span className="spinner"/> : step<3 ? "Next →" : "Join Network →"}
        </button>
      </div>
    </Modal>
  );
};

// ═══════════════════════════════════════════════════════════
// ARS BREAKDOWN
// ═══════════════════════════════════════════════════════════
const ArsBreakdown = ({ r }) => {
  const comps = [
    {label:"Citations",            weight:0.30, value:r.citations||0,           max:null},
    {label:"Peer Reviews",         weight:0.25, value:r.peerReviews||0,          max:null},
    {label:"Downloads",            weight:0.15, value:Math.min((r.downloads||0)/1000,20), max:20},
    {label:"Votes",                weight:0.15, value:Math.min((r.votes||0)/100,20),      max:20},
    {label:"Sponsor Endorsements", weight:0.10, value:r.sponsorEndorsements||0,  max:null},
    {label:"Bounty Completions",   weight:0.05, value:r.bountyCompletions||0,    max:null},
  ];
  const ars = calcARS(r);
  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
        <span style={{fontFamily:"'Space Mono',monospace",fontSize:11,letterSpacing:"0.06em",color:"#6B6B7A"}}>ARS SCORE</span>
        <span style={{fontSize:28,fontWeight:700,color:"#E8323C"}}>{ars}</span>
      </div>
      <div className="ars-bar-bg" style={{marginBottom:18}}><div className="ars-bar-fill" style={{width:`${(ars/10)*100}%`}}/></div>
      {comps.map(c=>{
        const contrib = parseFloat((c.value*c.weight).toFixed(2));
        return (
          <div key={c.label} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #D8D4CC",fontSize:13}}>
            <span style={{color:"#6B6B7A"}}>{c.label}</span>
            <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700}}>+{contrib}</span>
          </div>
        );
      })}
      <div style={{fontSize:11,color:"#6B6B7A",marginTop:12,fontFamily:"'Space Mono',monospace",letterSpacing:"0.04em"}}>
        FORMULA: citations×0.30 + peerReviews×0.25 + downloads×0.15 + votes×0.15 + endorsements×0.10 + bounties×0.05
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// NAVBAR
// ═══════════════════════════════════════════════════════════
const NAV_ITEMS = [
  {id:"home",       label:"Home"},
  {id:"launch",     label:"Launch"},
  {id:"archive",    label:"Research"},
  {id:"researchers",label:"Researchers"},
  {id:"network",    label:"Companies"},
  {id:"terminal",   label:"Terminal"},
  {id:"docs",       label:"Docs"},
];

const getActiveNav = (page) => {
  if(page.startsWith("topics:")) return "launch";
  if(["home","how-it-works","business-model","about","dashboard","feed","admin","sponsor-dashboard","researcher-onboarding"].includes(page)) return "home";
  if(["archive","paper","leaderboard","reports","roundtables","digest"].includes(page)) return "archive";
  if(["network","companies","labs","lab-profile","universities","sponsors","talent","technology"].includes(page)) return "network";
  // Note: "researchers" handled separately above
  if(["funding","bounties","post-bounty","cohorts","apply-cohort"].includes(page)) return "funding";
  if(["terminal"].includes(page)) return "terminal";
  if(["launch","launch-detail"].includes(page)||page.startsWith("launch-detail:")) return "launch";
  if(["researchers","researcher-profile"].includes(page)) return "researchers";
  if(["founders","investors"].includes(page)) return "network";
  if(page.startsWith("docs")) return "docs";
  return page;
};

const NAV_DESCRIPTIONS = {
  home:     "Launch feed and discovery",
  archive:      "Papers, essays, and knowledge archive",
  researchers:  "Browse ARS-scored researchers across sectors",
  network:  "Companies, labs, sponsors, and infrastructure",
  funding:  "Bounties, cohorts, and research funding",
  terminal: "Investor intelligence and deal flow",
  launch:   "Research-backed products across frontier tech",
  docs:     "Guides and protocol documentation",
};

const Navbar = ({ current, setPage, user, onAuthClick, showToast }) => {
  const activeNav = getActiveNav(current);
  const [hovered, setHovered] = useState(null);
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Logo onClick={()=>setPage("home")}/>
        <div className="nav-links">
          {NAV_ITEMS.map(n=>(
            <div key={n.id} style={{position:"relative"}}
              onMouseEnter={()=>setHovered(n.id)}
              onMouseLeave={()=>setHovered(null)}>
              <button className={`nav-link${activeNav===n.id?" active":""}`} onClick={()=>setPage(n.id)}>{n.label}</button>
              {hovered===n.id && activeNav!==n.id && (
                <div style={{position:"absolute",top:"calc(100% + 8px)",left:"50%",transform:"translateX(-50%)",background:"#1C1C27",color:"#F2EFE9",fontSize:11,fontFamily:"'Space Mono',monospace",letterSpacing:"0.04em",padding:"5px 10px",borderRadius:6,whiteSpace:"nowrap",zIndex:200,pointerEvents:"none"}}>
                  {NAV_DESCRIPTIONS[n.id]}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="nav-right">
          {user ? (
            <>
              <NotificationBell user={user} setPage={setPage}/>
              {user.role==="admin" && <button className="btn btn-ghost btn-sm" style={{padding:"7px 10px",color:"#E8323C"}} onClick={()=>setPage("admin")} title="Admin">⚙</button>}
              {["sponsor","admin"].includes(user.role) && <button className="btn btn-ghost btn-sm" style={{padding:"7px 10px"}} onClick={()=>setPage("sponsor-dashboard")} title="Sponsor Dashboard">◈</button>}
              <button className="btn btn-ghost btn-sm" onClick={()=>setPage("dashboard")} style={{padding:"7px 10px"}} title="Dashboard">⊞</button>
              <button className="btn btn-ghost btn-sm" onClick={()=>setPage("profile")}>
                <span style={{width:22,height:22,borderRadius:"50%",background:"#F5D94E",border:"1.5px solid #1C1C27",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700}}>{user.avatar}</span>
                {user.name.split(" ")[0]}
              </button>
              <button className="btn btn-outline btn-sm" onClick={()=>onAuthClick("logout")}>Out</button>
            </>
          ) : (
            <>
              <button className="btn btn-ghost btn-sm" onClick={()=>onAuthClick("login")}>Sign In</button>
              <button className="btn btn-primary btn-sm" onClick={()=>setPage("apply-cohort")}>Apply →</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

// ═══════════════════════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════════════════════
// Global toast ref — lets Footer call showToast without prop drilling
let _globalShowToast = (text, type) => {};

const FooterSubscribe = () => {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = () => {
    if (!email.includes("@")) { _globalShowToast("Enter a valid email.", "error"); return; }
    const r = subscriberSvc.subscribe(email.trim(), "weekly-digest");
    if (r.error) { _globalShowToast("Already subscribed!", "info"); }
    else { setDone(true); _globalShowToast("Subscribed to the Weekly Digest!", "success"); }
  };
  return (
    <div style={{borderBottom:"1px solid #D8D4CC",paddingBottom:40,marginBottom:40}}>
      <div style={{maxWidth:1280,margin:"0 auto",padding:"0 40px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:32,flexWrap:"wrap"}}>
        <div>
          <div style={{fontWeight:700,fontSize:17,marginBottom:4}}>Weekly Research Digest</div>
          <div style={{fontSize:14,color:"#6B6B7A"}}>Top AI papers, bounties, and cohort news — every Monday.</div>
        </div>
        {done ? (
          <div style={{fontFamily:"'Space Mono',monospace",fontSize:12,color:"#15803D",letterSpacing:"0.05em"}}>✓ YOU'RE IN</div>
        ) : (
          <div style={{display:"flex",gap:8,flexShrink:0}}>
            <input className="inp" style={{width:240,padding:"9px 14px",fontSize:14}} value={email}
              onChange={e=>setEmail(e.target.value)} placeholder="your@email.com"
              onKeyDown={e=>e.key==="Enter"&&submit()}/>
            <button className="btn btn-primary btn-sm" onClick={submit}>Subscribe →</button>
          </div>
        )}
      </div>
    </div>
  );
};

const Footer = ({ setPage }) => (
  <footer className="footer" style={{paddingTop:0}}>
    <div style={{paddingTop:48}}>
      <FooterSubscribe/>    </div>
    <div className="footer-inner">
      <div>
        <div className="footer-brand">AthenaX</div>
        <div className="footer-tagline">Where New Products Begin.</div>
      </div>
      <div style={{display:"flex",gap:56,flexWrap:"wrap"}}>
        <div>
          <div className="footer-col-label">Research</div>
          <button className="footer-link" onClick={()=>setPage("archive")}>Archive</button>
          <button className="footer-link" onClick={()=>setPage("leaderboard")}>Leaderboard</button>
          <button className="footer-link" onClick={()=>setPage("submit-paper")}>Submit a Paper</button>
          <button className="footer-link" onClick={()=>setPage("bounties")}>Bounties</button>
          <button className="footer-link" onClick={()=>setPage("cohorts")}>Cohorts</button>
          <button className="footer-link" onClick={()=>setPage("launch")}>Launch</button>
        </div>
        <div>
          <div className="footer-col-label">Network</div>
          <button className="footer-link" onClick={()=>setPage("researchers")}>Researchers</button>
            <button className="footer-link" onClick={()=>setPage("labs")}>Labs</button>
          <button className="footer-link" onClick={()=>setPage("universities")}>Universities</button>
          <button className="footer-link" onClick={()=>setPage("sponsors")}>Sponsors</button>
          <button className="footer-link" onClick={()=>setPage("technology")}>Companies</button>
        </div>
        <div>
          <div className="footer-col-label">Resources</div>
          <button className="footer-link" onClick={()=>setPage("docs")}>Docs</button>
          <button className="footer-link" onClick={()=>setPage("digest")}>Newsletter</button>
          <button className="footer-link" onClick={()=>setPage("how-it-works")}>How It Works</button>
          <button className="footer-link" onClick={()=>setPage("about")}>About</button>
          <button className="footer-link" onClick={()=>setPage("business-model")}>Business Model</button>
        </div>
      </div>
    </div>
    <div className="footer-legal">CC0 /// NO RIGHTS RESERVED /// OPEN SOURCE</div>
  </footer>
);

// ═══════════════════════════════════════════════════════════
// HOME PAGE
// ═══════════════════════════════════════════════════════════
const HomePage = ({ setPage, user, showToast }) => {
  const todayLaunches = SEED_LAUNCHES.filter(l=>l.launchedToday);
  const showLaunches  = todayLaunches.length > 0 ? todayLaunches : SEED_LAUNCHES.slice(0,5);

  return (
    <div>
      <div className="page-wrap" style={{paddingTop:72,paddingBottom:72}}>

        {/* ── 1. HERO ── */}
        <div style={{maxWidth:640,marginBottom:52}}>
          <div className="status-badge" style={{marginBottom:20}}>
            <div className="status-dot"/>
            <span>
              {todayLaunches.length>0
                ? `${todayLaunches.length} product${todayLaunches.length!==1?"s":""} launched today`
                : `${SEED_LAUNCHES.length} live launches`}
            </span>
          </div>
          <h1 style={{fontSize:"clamp(42px,6vw,70px)",lineHeight:1.0,marginBottom:22}}>
            Where New<br/>
            Products <span style={{color:"#E8323C"}}>Begin.</span>
          </h1>
          <p style={{fontSize:17,lineHeight:1.65,color:"#1C1C27",marginBottom:32,maxWidth:500}}>
            Discover research-backed products across frontier technology. Every founder is ARS-scored. Every product is grounded in real research.
          </p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            <button className="btn btn-primary" style={{fontSize:16,padding:"13px 28px"}}
              onClick={()=>setPage("launch")}>Explore Launches →</button>
            <button className="btn btn-outline" style={{fontSize:16,padding:"13px 28px"}}
              onClick={()=>{if(!user){showToast("Sign in to submit.","error");return;}setPage("launch");}}>
              Submit Your Product
            </button>
          </div>
        </div>

        {/* ── 2. NETWORK ACTIVITY ── */}
        <WindowCard label="NETWORK_ACTIVITY.SYS" style={{marginBottom:52}}>
          <div style={{display:"flex",flexWrap:"wrap",gap:0}}>
            {[
              {value:`${SEED_LAUNCHES.length}`,         label:"launches this month"},
              {value:"$18.4M",                           label:"raised by AthenaX startups"},
              {value:(SEED_LAUNCHES.reduce((a,l)=>a+l.founders.reduce((b,f)=>b+f.ars,0)/l.founders.length,0)/SEED_LAUNCHES.length).toFixed(1), label:"average founder ARS"},
              {value:"142",                              label:"investor introductions"},
            ].map((m,i,arr)=>(
              <div key={m.label} style={{
                flex:"1 1 160px",
                padding:"20px 24px",
                borderRight: i<arr.length-1 ? "1.5px solid #D8D4CC" : "none",
              }}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:26,fontWeight:700,color:"#E8323C",marginBottom:6,lineHeight:1}}>
                  {m.value}
                </div>
                <div style={{fontSize:12,color:"#6B6B7A",fontFamily:"'Space Mono',monospace",letterSpacing:"0.03em"}}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </WindowCard>

        {/* ── 3. PERSONALIZED FEED (logged-in with follows only) ── */}
        {user && (()=>{
          const signals = notifSvc.getFeedSignals(user.id);
          if (signals.length === 0) return null;
          return (
            <div style={{marginBottom:52}}>
              <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:8}}>
                <h2 style={{fontSize:24}}>Your Feed</h2>
                <button className="link-arrow" onClick={()=>setPage("feed")}>See All →</button>
              </div>
              <hr className="divider"/>
              {signals.slice(0,3).map((sig,i)=>(
                <div key={i} className="archive-row" style={{cursor:"pointer"}} onClick={()=>{
                  if(sig.kind==="paper")  setPage(`paper:${sig.item.id}`);
                  if(sig.kind==="launch") setPage(`launch-detail:${sig.item.id}`);
                  if(sig.kind==="bounty") setPage("bounties");
                }}>
                  <div className="archive-icon" style={{background:"#F9F5DC",flexShrink:0}}>
                    {sig.kind==="paper"  && <IconPaperSmall/>}
                    {sig.kind==="launch" && <span style={{fontSize:11,fontWeight:700}}>{sig.item.name?.charAt(0)||"L"}</span>}
                    {sig.kind==="bounty" && <IconBounties size={14}/>}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:10,fontFamily:"'Space Mono',monospace",color:"#6B6B7A",marginBottom:2,textTransform:"uppercase"}}>{sig.label}</div>
                    <div className="archive-title" style={{fontSize:14}}>
                      {sig.kind==="paper"  && sig.item.title}
                      {sig.kind==="launch" && sig.item.name}
                      {sig.kind==="bounty" && sig.item.title}
                    </div>
                  </div>
                  <span style={{color:"#6B6B7A",fontSize:14,flexShrink:0}}>→</span>
                </div>
              ))}
            </div>
          );
        })()}

        {/* ── 4. TODAY'S LAUNCHES ── */}
        <div style={{marginBottom:52}}>
          <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:8}}>
            <h2 style={{fontSize:28}}>{todayLaunches.length>0?"Today's Launches":"Top Launches"}</h2>
            <button className="link-arrow" onClick={()=>setPage("launch")}>See All →</button>
          </div>
          <hr className="divider"/>
          {showLaunches.map(launch=>(
            <div key={launch.id} className="archive-row" style={{cursor:"pointer"}}
              onClick={()=>setPage(`launch-detail:${launch.id}`)}>
              <div style={{width:40,height:40,borderRadius:8,border:"1.5px solid #1C1C27",background:"#F9F5DC",
                display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,flexShrink:0}}>
                {launch.name.charAt(0)}
              </div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:2,flexWrap:"wrap"}}>
                  <div className="archive-title">{launch.name}</div>
                  {launch.launchedToday && <span className="ftag" style={{background:"#D4EDDA",fontSize:10,fontWeight:700}}>✦ Today</span>}
                  <span className="topic-pill" style={{fontSize:10,padding:"2px 8px"}}>{launch.sector}</span>
                </div>
                <div className="archive-meta">
                  {launch.founders.map(f=>f.name.split(" ").pop()).join(", ")}
                  &nbsp;·&nbsp;ARS {launch.founders.map(f=>f.ars).join(" / ")}
                </div>
                <div style={{fontSize:12,color:"#6B6B7A",marginTop:3,lineHeight:1.5}}>
                  {launch.desc.slice(0,110)}…
                </div>
              </div>
              <div style={{flexShrink:0,textAlign:"right",minWidth:64}}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:15,fontWeight:700,color:"#E8323C"}}>
                  ▲ {launch.votes.toLocaleString()}
                </div>
                <div style={{fontSize:11,color:"#6B6B7A",marginTop:3}}>
                  💬 {launch.comments.length}
                </div>
              </div>
            </div>
          ))}
          <div style={{marginTop:18,display:"flex",gap:12}}>
            <button className="btn btn-primary" onClick={()=>setPage("launch")}>View All Launches →</button>
            <button className="btn btn-outline" onClick={()=>setPage("archive")}>Research Archive</button>
          </div>
        </div>

        {/* ── 5. EXPLORE ATHENAX ── */}
        <div style={{paddingTop:40,borderTop:"2px solid #D8D4CC"}}>
          <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:18}}>
            EXPLORE ATHENAX
          </div>
          <div className="grid-4">
            {[
              {icon:<IconLabs/>,     label:"Research",  sub:"Papers & archive",       bg:"#EAF0F6", page:"archive"},
              {icon:<IconTerminal/>, label:"Terminal",  sub:"Investor intelligence",  bg:"#F9F5DC", page:"terminal"},
              {icon:<IconBounties/>, label:"Bounties",  sub:"Funded challenges",      bg:"#F2EFE9", page:"bounties"},
              {icon:<IconBuilders/>, label:"Cohorts",   sub:"Get funded · 5–8% equity", bg:"#F2EFE9", page:"cohorts"},
            ].map(item=>(
              <button key={item.label} onClick={()=>setPage(item.page)}
                style={{textAlign:"left",background:item.bg,border:"2px solid #1C1C27",borderRadius:10,
                  padding:"16px 18px",cursor:"pointer",boxShadow:"3px 3px 0 #1C1C27"}}>
                <div style={{marginBottom:10}}>{item.icon}</div>
                <div style={{fontSize:15,fontWeight:700,marginBottom:3}}>{item.label}</div>
                <div style={{fontSize:12,color:"#6B6B7A"}}>{item.sub}</div>
              </button>
            ))}
          </div>
        </div>

      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};


const HowItWorksPage = ({ setPage }) => (
  <div>
    <div className="page-wrap section">
      <div className="path-badge">/root/how-it-works</div>
      <h1 style={{fontSize:48,marginBottom:12}}>How AthenaX Works</h1>
      <p style={{fontSize:18,color:"#6B6B7A",maxWidth:640,lineHeight:1.6,marginBottom:0}}>AthenaX is the intelligence layer between academic AI research and the global AI economy. Ideas enter as papers and exit as funded companies — with AthenaX taking 5–8% equity in every incubated startup.</p>
      <hr className="divider"/>

      <div className="grid-2" style={{gap:22,marginBottom:44}}>
        {[
          {step:"01",label:"RESEARCH",title:"Academic Research",desc:"Researchers submit papers through the AthenaX network. Labs produce open-access research across AI, robotics, biotech, and frontier technology — funded by sponsors and AthenaX grants."},
          {step:"02",label:"VALIDATE",title:"Peer Review + ARS",desc:"Papers undergo peer review. The AthenaX Reputation Score (ARS) is computed from citations, downloads, reviews, votes, endorsements, and bounty completions."},
          {step:"03",label:"FUND",title:"Company Sponsorship",desc:"AI companies and infrastructure providers sponsor research tracks and post bounties. Grants flow directly to validated researchers and labs — open-access output, published under their brand."},
          {step:"04",label:"BUILD",title:"Builder Cohorts",desc:"Top researchers enter 12-week Builder Cohorts. AthenaX invests $150–250K and takes 5–8% equity. Cohort companies get infrastructure partnerships, investor introductions, and talent — regardless of sector."},
          {step:"05",label:"LAUNCH",title:"Ecosystem Impact",desc:"Cohort graduates launch with investor backing, sponsor partnerships, and AthenaX distribution. Research becomes products. Researchers become founders."},
          {step:"06",label:"REPEAT",title:"Flywheel",desc:"New AI companies become sponsors. Researchers gain reputation. The network compounds. Every funding cycle makes the next one stronger."},
        ].map(s=>(
          <WindowCard key={s.step} label={`>_ STEP_${s.step}: ${s.label}`}>
            <h3 style={{fontSize:20,marginBottom:10}}>{s.title}</h3>
            <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6}}>{s.desc}</p>
          </WindowCard>
        ))}
      </div>

      <WindowCard label="FLYWHEEL.SYS" bodyClass="window-body window-body-yellow">
        <h3 style={{fontSize:22,marginBottom:16}}>The AthenaX Flywheel</h3>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center",justifyContent:"center"}}>
          {["Research Indexed","ARS Scored","Product Built","Launched on AthenaX","Developers Discover","Investors Follow","Capital Raised","New Research"].map((s,i)=>(
            <span key={s} style={{display:"flex",alignItems:"center",gap:8}}>
              <span className="ftag">{s}</span>
              {i<7 && <span style={{color:"#6B6B7A"}}>→</span>}
            </span>
          ))}
        </div>
      </WindowCard>
    </div>
    <Footer setPage={setPage}/>
  </div>
);

// ═══════════════════════════════════════════════════════════
// MEDIA ICON — matches real AthenaX icon style per type
// ═══════════════════════════════════════════════════════════
const MediaIcon = ({ type }) => {
  if (type === "Video") return (
    <div className="archive-icon" style={{background:"#EAF0F6"}}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <polygon points="5,3 13,8 5,13" fill="#1C1C27"/>
      </svg>
    </div>
  );
  if (type === "Log") return (
    <div className="archive-icon" style={{background:"#1C1C27"}}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <text x="2" y="12" fontSize="11" fill="#F2EFE9" fontFamily="monospace">&gt;_</text>
      </svg>
    </div>
  );
  // Essay / default
  return (
    <div className="archive-icon" style={{background:"#F9F5DC"}}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="3" y="1" width="10" height="14" rx="1" stroke="#1C1C27" strokeWidth="1.5"/>
        <line x1="5" y1="5" x2="11" y2="5" stroke="#1C1C27" strokeWidth="1.2"/>
        <line x1="5" y1="8" x2="11" y2="8" stroke="#1C1C27" strokeWidth="1.2"/>
        <line x1="5" y1="11" x2="9" y2="11" stroke="#1C1C27" strokeWidth="1.2"/>
      </svg>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// MEDIA DETAIL PAGE
// ═══════════════════════════════════════════════════════════
const MediaPage = ({ mediaId, setPage }) => {
  const item = SEED_MEDIA.find(m => m.id === mediaId);
  if (!item) return <div className="page-wrap section"><p>Not found.</p></div>;
  return (
    <div>
      <div className="page-wrap section">
        <button className="link-arrow" onClick={()=>setPage("archive")} style={{marginBottom:20}}>← Back to Archive</button>
        <div className="path-badge">/root/archive/{item.slug}</div>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
          <MediaIcon type={item.type}/>
          <span className="topic-pill">{item.type}</span>
          <span style={{fontSize:13,color:"#6B6B7A",fontFamily:"'Space Mono',monospace"}}>{item.date}</span>
        </div>
        <h1 style={{fontSize:42,marginBottom:28}}>{item.title}</h1>
        {item.type === "Video" && (
          <div style={{marginBottom:28,background:"#1C1C27",borderRadius:14,border:"2px solid #1C1C27",
            aspectRatio:"16/9",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:"5px 5px 0 #1C1C27"}}>
            <div style={{textAlign:"center"}}>
              <div style={{width:64,height:64,borderRadius:"50%",background:"rgba(255,255,255,0.15)",border:"2px solid rgba(255,255,255,0.4)",
                display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px"}}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <polygon points="8,5 20,12 8,19" fill="white"/>
                </svg>
              </div>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:"rgba(255,255,255,0.5)",letterSpacing:"0.06em"}}>CLICK TO PLAY (DEMO)</div>
            </div>
          </div>
        )}
        <WindowCard label={`${item.type.toUpperCase()}_CONTENT.TXT`}>
          <p style={{fontSize:16,lineHeight:1.8,color:"#1C1C27"}}>{item.body}</p>
        </WindowCard>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// ARCHIVE PAGE — papers + typed media, exactly like real site
// ═══════════════════════════════════════════════════════════
const ArchivePage = ({ setPage, initialTab="media" }) => {
  const [tab, setTab] = useState(initialTab); // "media" | "papers" | "leaderboard"

  // All media entries sorted newest first
  const allMedia = [...SEED_MEDIA].sort((a,b) => b.date.localeCompare(a.date));

  const [paperFilter, setPaperFilter] = useState("ALL");
  const paperTopics = ["ALL", ...Array.from(new Set(SEED_PAPERS.map(p => p.topic)))];
  const filteredPapers = paperFilter === "ALL" ? SEED_PAPERS : SEED_PAPERS.filter(p => p.topic === paperFilter);

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/archive</div>
        <h1 style={{fontSize:48,marginBottom:8}}>The Archive</h1>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>Artifacts, learnings, and broadcasts.</p>
        <hr className="divider"/>

        {/* Tabs */}
        <div style={{display:"flex",gap:8,marginBottom:32}}>
          {[["media","Artifacts & Broadcasts"],["papers","Research Papers"],["leaderboard","ARS Leaderboard"]].map(([id,label])=>(
            <button key={id}
              className={tab===id ? "btn btn-ghost btn-sm" : "btn btn-outline btn-sm"}
              style={tab===id ? {background:"#F5D94E"} : {}}
              onClick={()=>setTab(id)}>{label}</button>
          ))}
        </div>

        {/* MEDIA TAB — matches real AthenaX archive layout exactly */}
        {tab === "media" && (
          <div>
            {allMedia.map(item => (
              <div key={item.id} className="archive-row" onClick={()=>setPage(`media:${item.id}`)}>
                <MediaIcon type={item.type}/>
                <div style={{flex:1}}>
                  <div className="archive-title">{item.title}</div>
                  <div className="archive-meta">{item.date} &nbsp;//&nbsp; {item.type}</div>
                </div>
                <span style={{color:"#6B6B7A",fontSize:18}}>→</span>
              </div>
            ))}
          </div>
        )}

        {/* PAPERS TAB */}
        {tab === "papers" && (
          <div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:24}}>
              {paperTopics.map(t=>(
                <button key={t}
                  className={paperFilter===t ? "btn btn-ghost btn-sm" : "btn btn-outline btn-sm"}
                  style={paperFilter===t ? {background:"#F5D94E"} : {}}
                  onClick={()=>setPaperFilter(t)}>{t}</button>
              ))}
            </div>
            {filteredPapers.map(p=>(
              <div key={p.id} className="archive-row" onClick={()=>setPage(`paper:${p.id}`)}>
                <MediaIcon type="Essay"/>
                <div style={{flex:1}}>
                  <div className="archive-title">{p.title}</div>
                  <div className="archive-meta">{p.year} &nbsp;//&nbsp; {p.topic} &nbsp;//&nbsp; {p.authors[0]}</div>
                </div>
                <div style={{display:"flex",gap:16,alignItems:"center",flexShrink:0}}>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontFamily:"'Space Mono',monospace",fontSize:13,fontWeight:700,color:"#E8323C"}}>{p.reviewScore}</div>
                    <div style={{fontSize:11,color:"#6B6B7A"}}>score</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontFamily:"'Space Mono',monospace",fontSize:13,fontWeight:700}}>{p.citations}</div>
                    <div style={{fontSize:11,color:"#6B6B7A"}}>cites</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* LEADERBOARD TAB */}
        {tab === "leaderboard" && (
          <WindowCard label="LEADERBOARD.SYS">
            {SEED_LEADERBOARD.map(r=>{
              const ars = calcARS({citations:r.citations,downloads:r.downloads,votes:r.votes,peerReviews:8,sponsorEndorsements:2,bountyCompletions:1});
              return (
                <div key={r.rank} className="lb-row">
                  <div className={`lb-rank${r.rank===1?" gold":""}`}>#{r.rank}</div>
                  <div className="lb-avatar">{r.name.charAt(0)}</div>
                  <div>
                    <div className="lb-name">{r.name}</div>
                    <div className="lb-meta">{r.university} — {r.lab}</div>
                  </div>
                  <div className="lb-ars">{ars}</div>
                </div>
              );
            })}
          </WindowCard>
        )}
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// PAPER PAGE
// ═══════════════════════════════════════════════════════════
const PaperPage = ({ paperId, setPage, user, showToast }) => {
  const paper = SEED_PAPERS.find(p=>p.id===paperId);
  const [voted, setVoted] = useState(false);
  const [voteCount, setVoteCount] = useState(0);
  useEffect(()=>{ if(paper) setVoteCount(paper.votes); },[paperId]);
  if(!paper) return <div className="page-wrap section"><p>Paper not found.</p></div>;

  const handleVote = () => {
    if(!user){showToast("Sign in to vote.","error");return;}
    if(voted){showToast("Already voted.","info");return;}
    setVoted(true); setVoteCount(v=>v+1);
    showToast("Vote recorded!","success");
  };

  return (
    <div>
      <div className="page-wrap section">
        <SEOMeta
          title={`${paper.title} | AthenaX Research`}
          description={`${paper.abstract.slice(0,155)}`}
        />
        <button className="link-arrow" onClick={()=>setPage("archive")} style={{marginBottom:20}}>← Back to Archive</button>
        <div className="path-badge">/root/research/{toSlug(paper.title)}</div>
        <h1 style={{fontSize:36,marginBottom:16,letterSpacing:"-0.02em"}}>{paper.title}</h1>
        <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:28}}>
          <button className="topic-pill" style={{cursor:"pointer",border:"none",fontFamily:"'Space Grotesk',sans-serif"}} onClick={()=>setPage(`terminal:topic:${paper.topic}`)}>{paper.topic}</button>
          <FollowButton user={user} type="topic" targetId={paper.topic.toLowerCase().replace(/\s+/g,"-")} targetName={paper.topic} showToast={showToast} size="sm"/>
          <span className="ftag">{paper.year}</span>
          <span className="ftag">{paper.lab}</span>
          <span className="ftag">{paper.university}</span>
        </div>
        <div className="grid-2" style={{gap:22}}>
          <WindowCard label="ABSTRACT.TXT">
            <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27"}}>{paper.abstract}</p>
            <hr className="divider-sm"/>
            <div style={{fontSize:13,color:"#6B6B7A",marginBottom:16}}>Authors: {paper.authors.join(", ")}</div>
            <button
              className={voted?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"}
              onClick={handleVote}
              style={voted?{background:"#D4EDDA"}:{}}
            >
              {voted?"✓ Voted":"▲ Upvote"} &nbsp;·&nbsp; {voteCount.toLocaleString()}
            </button>
          </WindowCard>
          <div>
            <WindowCard label="METRICS.SYS" style={{marginBottom:20}}>
              <div className="grid-2" style={{gap:12}}>
                <div className="stat-card"><div className="stat-label">Citations</div><div className="stat-value">{paper.citations}</div></div>
                <div className="stat-card"><div className="stat-label">Downloads</div><div className="stat-value">{paper.downloads.toLocaleString()}</div></div>
                <div className="stat-card"><div className="stat-label">Peer Reviews</div><div className="stat-value">{paper.peerReviews}</div></div>
                <div className="stat-card"><div className="stat-label">Review Score</div><div className="stat-value" style={{color:"#E8323C"}}>{paper.reviewScore}</div></div>
              </div>
            </WindowCard>
            <WindowCard label="ARS_SCORE.SYS" bodyClass="window-body window-body-yellow">
              <ArsBreakdown r={{citations:paper.citations,peerReviews:paper.peerReviews||0,downloads:paper.downloads,votes:paper.votes,sponsorEndorsements:2,bountyCompletions:1}}/>
            </WindowCard>
          </div>
        </div>

        {/* Products built on this paper */}
        {(()=>{
          const launches = SEED_LAUNCHES.filter(l=>l.papers.includes(paper.title));
          if(launches.length===0) return null;
          return (
            <div style={{marginTop:28}}>
              <WindowCard label="PRODUCTS_BUILT_ON_THIS.SYS" bodyClass="window-body window-body-blue">
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>
                  {launches.length} PRODUCT{launches.length!==1?"S":""} LAUNCHED FROM THIS RESEARCH
                </div>
                {launches.map(l=>(
                  <div key={l.id} className="archive-row" style={{cursor:"pointer"}} onClick={()=>setPage(`launch-detail:${l.id}`)}>
                    <div style={{width:32,height:32,borderRadius:6,border:"1.5px solid #1C1C27",background:"#F9F5DC",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:14,flexShrink:0}}>
                      {l.name.charAt(0)}
                    </div>
                    <div style={{flex:1,marginLeft:10}}>
                      <div className="archive-title" style={{fontSize:14}}>{l.name}</div>
                      <div className="archive-meta">{l.sector} · {l.stage} · {l.funding} · ▲ {l.votes}</div>
                    </div>
                    <span style={{color:"#6B6B7A",fontSize:14}}>→</span>
                  </div>
                ))}
              </WindowCard>
            </div>
          );
        })()}

        {/* Related research */}
        {(()=>{
          const sameTopic = SEED_PAPERS.filter(p=>p.id!==paper.id && p.topic===paper.topic);
          const sameLab   = SEED_PAPERS.filter(p=>p.id!==paper.id && p.lab===paper.lab && p.topic!==paper.topic);
          const related   = [...sameTopic, ...sameLab].slice(0,4);
          if(related.length===0) return null;
          return (
            <div style={{marginTop:36}}>
              <WindowCard label="RELATED_RESEARCH.SYS" bodyClass="window-body window-body-blue">
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>PAPERS ON SAME TOPIC OR FROM SAME LAB</div>
                {related.map(p=>(
                  <div key={p.id} className="archive-row" onClick={()=>setPage(`paper:${p.id}`)}>
                    <MediaIcon type="Essay"/>
                    <div style={{flex:1}}>
                      <div className="archive-title">{p.title}</div>
                      <div className="archive-meta">{p.year} // {p.topic} // {p.lab}</div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <div style={{fontFamily:"'Space Mono',monospace",fontSize:12,fontWeight:700,color:"#E8323C"}}>{p.citations}</div>
                      <div style={{fontSize:10,color:"#6B6B7A"}}>cites</div>
                    </div>
                  </div>
                ))}
              </WindowCard>
            </div>
          );
        })()}
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// NETWORK PAGE
// ═══════════════════════════════════════════════════════════
const NetworkPage = ({ setPage }) => (
  <div>
    <div className="page-wrap section">
      <div className="path-badge">/root/companies</div>
      <h1 style={{fontSize:48,marginBottom:8}}>Research Network</h1>
      <p style={{fontSize:17,color:"#6B6B7A"}}>Universities, labs, and companies across frontier technology.</p>
      <hr className="divider"/>
      <div className="grid-2" style={{gap:22,marginBottom:44}}>
        <WindowCard label="DIR: /LABS" bodyClass="window-body window-body-blue">
          <div className="icon-tile icon-tile-blue"><IconLabs/></div>
          <h3 style={{fontSize:22,marginBottom:10}}>Research Labs</h3>
          <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>Partner labs producing credentialed open research. From MIT DCI to EF Research.</p>
          <hr className="divider-sm"/>
          <button className="link-arrow" onClick={()=>setPage("labs")}>Open Directory →</button>
        </WindowCard>
        <WindowCard label="DIR: /UNIVERSITIES" bodyClass="window-body window-body-yellow">
          <div className="icon-tile icon-tile-yellow"><IconUniversities/></div>
          <h3 style={{fontSize:22,marginBottom:10}}>Universities</h3>
          <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>Institutional partnerships with the world's leading research-focused universities.</p>
          <hr className="divider-sm"/>
          <button className="link-arrow" onClick={()=>setPage("universities")}>Open Directory →</button>
        </WindowCard>
        <WindowCard label="DIR: /SPONSORS" bodyClass="window-body">
          <div className="icon-tile icon-tile-green"><IconSponsors/></div>
          <h3 style={{fontSize:22,marginBottom:10}}>Protocol Sponsors</h3>
          <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>AI companies, infrastructure providers, and venture investors sponsoring the research that shapes the global AI stack.</p>
          <hr className="divider-sm"/>
          <button className="link-arrow" onClick={()=>setPage("sponsors")}>Open Directory →</button>
        </WindowCard>
        <WindowCard label="DIR: /RESEARCHERS" bodyClass="window-body window-body-yellow">
          <div className="icon-tile icon-tile-yellow"><IconResearchers/></div>
          <h3 style={{fontSize:22,marginBottom:10}}>Researcher Directory</h3>
          <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>Browse ARS-scored researchers by topic and lab. Filter by cohort eligibility and hiring status.</p>
          <hr className="divider-sm"/>
          <button className="link-arrow" onClick={()=>setPage("researchers")}>Browse Researchers →</button>
        </WindowCard>
        <WindowCard label="DIR: /FOUNDERS" bodyClass="window-body">
          <div className="icon-tile icon-tile-pink"><IconBuilders/></div>
          <h3 style={{fontSize:22,marginBottom:10}}>Founders</h3>
          <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>ARS-scored founders who have launched research-backed products. Browse by sector, ARS score, and funding stage.</p>
          <hr className="divider-sm"/>
          <button className="link-arrow" onClick={()=>setPage("founders")}>Browse Founders →</button>
        </WindowCard>
        <WindowCard label="DIR: /INVESTORS">
          <div className="icon-tile icon-tile-green"><IconSponsors/></div>
          <h3 style={{fontSize:22,marginBottom:10}}>Investors</h3>
          <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>Venture investors and funds using Terminal to discover pre-formation founders early.</p>
          <hr className="divider-sm"/>
          <button className="link-arrow" onClick={()=>setPage("investors")}>Browse Investors →</button>
        </WindowCard>
        <WindowCard label="DIR: /STARTUPS" bodyClass="window-body">
          <div className="icon-tile icon-tile-pink"><IconTalent/></div>
          <h3 style={{fontSize:22,marginBottom:10}}>Startup Marketplace</h3>
          <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>Companies, products, protocols, and infrastructure. Each listing shows research lineage, launch history, and open roles.</p>
          <hr className="divider-sm"/>
          <button className="link-arrow" onClick={()=>setPage("talent")}>Browse Companies →</button>
        </WindowCard>
      </div>
    </div>
    <Footer setPage={setPage}/>
  </div>
);

// ═══════════════════════════════════════════════════════════
// LABS PAGE
// ═══════════════════════════════════════════════════════════
const LabsPage = ({ setPage, setSelectedLab }) => {
  const sorted = [...SEED_LABS].sort((a,b) => (b.active?1:0)-(a.active?1:0));
  // Compute real paper counts from SEED_PAPERS
  const paperCount = (labName) => SEED_PAPERS.filter(p=>p.lab===labName).length;
  return (
  <div>
    <div className="page-wrap section">
      <div className="path-badge">/root/network/labs</div>
      <h1 style={{fontSize:48,marginBottom:8}}>Research Labs</h1>
      <p style={{fontSize:17,color:"#6B6B7A"}}>Partner institutions producing open research.</p>
      <hr className="divider"/>
      <div className="grid-2" style={{gap:22}}>
        {sorted.map(lab=>(
          <div key={lab.id} className="archive-row" style={{flexDirection:"column",alignItems:"flex-start",cursor:"pointer",opacity:lab.active?1:0.55}} onClick={()=>{setSelectedLab(lab);setPage("lab-profile");}}>
            <div style={{display:"flex",alignItems:"center",gap:12,width:"100%"}}>
              <div className="archive-icon" style={{background:"#EAF0F6"}}><IconLabsSmall/></div>
              <div style={{flex:1}}>
                <div className="archive-title">{lab.name}</div>
                <div className="archive-meta">{lab.focus}</div>
              </div>
              <span className={`ftag`} style={{background:lab.active?"#D4EDDA":"#F5DDE0"}}>{lab.active?"Active":"Inactive"}</span>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10}}>
              {lab.tags.map(t=><span key={t} className="ftag">{t}</span>)}
            </div>
            <div style={{fontSize:13,color:"#6B6B7A",marginTop:8}}>
              {paperCount(lab.name) || lab.papers} papers indexed
              {!lab.active && <span style={{marginLeft:8,color:"#E8323C",fontWeight:600}}>· Not accepting new research</span>}
            </div>
          </div>
        ))}
      </div>
      <div style={{marginTop:44}}>
        <WindowCard label="JOIN_NETWORK.SYS" bodyClass="window-body window-body-yellow">
          <h3 style={{fontSize:22,marginBottom:10}}>Is Your Lab on AthenaX?</h3>
          <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:18}}>We partner with research labs worldwide. Apply to join the network — get access to protocol sponsors, bounty funding, and the builder cohort pipeline.</p>
          <button className="btn btn-primary" onClick={()=>setPage("apply-lab")}>Apply as a Lab →</button>
        </WindowCard>
      </div>
    </div>
    <Footer setPage={setPage}/>
  </div>
  );
};

// ═══════════════════════════════════════════════════════════
// LAB PROFILE
// ═══════════════════════════════════════════════════════════
const LabProfilePage = ({ lab, setPage, user, showToast }) => {
  if(!lab) return null;
  const labPapers = SEED_PAPERS.filter(p=>p.lab===lab.name);
  const realCount = labPapers.length || lab.papers;
  return (
    <div>
      <div className="page-wrap section">
        <button className="link-arrow" onClick={()=>setPage("labs")} style={{marginBottom:20}}>← Back to Labs</button>
        <div className="path-badge">/root/network/labs/{lab.id}</div>
        <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:8,flexWrap:"wrap"}}>
          <h1 style={{fontSize:42}}>{lab.name}</h1>
          <FollowButton user={user} type="lab" targetId={lab.id} targetName={lab.name} showToast={showToast}/>
          <span className="ftag" style={{background:lab.active?"#D4EDDA":"#F5DDE0"}}>{lab.active?"Active":"Inactive"}</span>
        </div>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>{lab.focus}</p>
        <hr className="divider"/>
        <div className="grid-2" style={{gap:22}}>
          <div>
            <WindowCard label="LAB_OVERVIEW.SYS">
              <p style={{fontSize:15,lineHeight:1.7,marginBottom:20}}>{lab.description}</p>
              <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
                {lab.tags.map(t=><span key={t} className="topic-pill">{t}</span>)}
              </div>
              <hr className="divider-sm"/>
              <div style={{fontSize:13,color:"#6B6B7A"}}>Partners: {lab.partners.join(", ")}</div>
            </WindowCard>
            <WindowCard label="RESEARCHERS.SYS" style={{marginTop:20}}>
              {lab.researchers.map(r=>(
                <div key={r} className="lb-row">
                  <div className="lb-avatar">{r.charAt(0)}</div>
                  <div className="lb-name">{r}</div>
                </div>
              ))}
            </WindowCard>
          </div>
          <div>
            <WindowCard label="METRICS.SYS" style={{marginBottom:20}}>
              <div className="grid-2" style={{gap:12}}>
                <div className="stat-card"><div className="stat-label">Papers Indexed</div><div className="stat-value">{realCount}</div></div>
                <div className="stat-card"><div className="stat-label">Researchers</div><div className="stat-value">{lab.researchers.length}</div></div>
                <div className="stat-card"><div className="stat-label">Partners</div><div className="stat-value">{lab.partners.length}</div></div>
                <div className="stat-card"><div className="stat-label">Status</div><div className="stat-value" style={{fontSize:18,color:lab.active?"#15803D":"#E8323C"}}>{lab.active?"Online":"Offline"}</div></div>
              </div>
            </WindowCard>
            <WindowCard label="LAB_PAPERS.SYS" bodyClass="window-body window-body-blue">
              {labPapers.length===0
                ? <p style={{color:"#6B6B7A",fontSize:14}}>No indexed papers yet.</p>
                : labPapers.map(p=>(
                  <div key={p.id} className="archive-row" style={{marginBottom:8}} onClick={()=>setPage(`paper:${p.id}`)}>
                    <div style={{flex:1}}>
                      <div className="archive-title" style={{fontSize:14}}>{p.title}</div>
                      <div className="archive-meta">{p.year} // {p.topic}</div>
                    </div>
                  </div>
                ))
              }
              {lab.active && (
                <button className="btn btn-primary btn-sm" style={{width:"100%",marginTop:12,justifyContent:"center"}} onClick={()=>setPage("cohorts")}>
                  View Open Cohorts →
                </button>
              )}
            </WindowCard>
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// UNIVERSITIES PAGE
// ═══════════════════════════════════════════════════════════
const UniversitiesPage = ({ setPage }) => {
  const unis = [
    {name:"MIT",            country:"USA",     labs:2, focus:"Digital currencies, AI agents"},
    {name:"Stanford",       country:"USA",     labs:1, focus:"Blockchain protocols, cryptography"},
    {name:"Oxford",         country:"UK",      labs:1, focus:"Governance, internet & society"},
    {name:"ETH Zurich",     country:"CH",      labs:1, focus:"Consensus, formal verification"},
    {name:"Imperial College",country:"UK",     labs:1, focus:"Applied protocol engineering"},
    {name:"Harvard",        country:"USA",     labs:1, focus:"Digital currency, economics"},
    {name:"Columbia",       country:"USA",     labs:1, focus:"EVM, developer tooling"},
    {name:"Caltech",        country:"USA",     labs:1, focus:"Distributed systems"},
  ];
  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/network/universities</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Universities</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>Institutional academic partners.</p>
        <hr className="divider"/>
        <div className="grid-3" style={{gap:20}}>
          {unis.map(u=>(
            <WindowCard key={u.name} label={`UNI: ${u.name.toUpperCase()}`}>
              <h3 style={{fontSize:20,marginBottom:6}}>{u.name}</h3>
              <div style={{fontSize:13,color:"#6B6B7A",marginBottom:12}}>{u.country} · {u.labs} lab{u.labs>1?"s":""}</div>
              <p style={{fontSize:14,color:"#1C1C27",lineHeight:1.5}}>{u.focus}</p>
            </WindowCard>
          ))}
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// SPONSORS PAGE
// ═══════════════════════════════════════════════════════════
const SponsorOnboardingPage = ({ setPage, user, showToast }) => {
  const [form,setForm] = useState({org:user?.organization||"",contact:user?.name||"",email:user?.email||"",model:"Sponsored Program",budget:"",focus:"",why:""});
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));
  const submit = () => {
    if(!form.org||!form.email||!form.why){showToast("Please fill in all required fields.","error");return;}
    showToast("Sponsorship enquiry submitted! We'll be in touch within 48 hours.","success");
    setPage("sponsors");
  };
  return (
    <div>
      <div className="page-wrap section" style={{maxWidth:680}}>
        <div className="path-badge">/root/sponsor/apply</div>
        <h1 style={{fontSize:42,marginBottom:8}}>Become a Sponsor</h1>
        <p style={{fontSize:16,color:"#6B6B7A",marginBottom:0}}>Fund credentialed research. Get academic credibility. Access top talent.</p>
        <hr className="divider"/>
        <WindowCard label="SPONSOR_ENQUIRY.FORM">
          <div className="inp-group"><label className="inp-label">Protocol / Organisation *</label><input className="inp" value={form.org} onChange={set("org")} placeholder="e.g. Scroll, Aztec, Starknet"/></div>
          <div className="inp-group"><label className="inp-label">Contact Name *</label><input className="inp" value={form.contact} onChange={set("contact")} placeholder="Your name"/></div>
          <div className="inp-group"><label className="inp-label">Email *</label><input className="inp" type="email" value={form.email} onChange={set("email")} placeholder="you@protocol.io"/></div>
          <div className="inp-group">
            <label className="inp-label">Funding Model</label>
            <select className="inp" value={form.model} onChange={set("model")}>
              <option>Sponsored Program</option>
              <option>Research Bounty</option>
              <option>Cohort Sponsor</option>
              <option>Pilot ($20K–50K)</option>
            </select>
          </div>
          <div className="inp-group"><label className="inp-label">Estimated Budget</label><input className="inp" value={form.budget} onChange={set("budget")} placeholder="e.g. $50,000"/></div>
          <div className="inp-group"><label className="inp-label">Research Focus Area</label><input className="inp" value={form.focus} onChange={set("focus")} placeholder="e.g. ZK proofs, DAO governance, tokenomics"/></div>
          <div className="inp-group"><label className="inp-label">Why do you want to sponsor research? *</label><textarea className="inp" rows={3} value={form.why} onChange={set("why")} placeholder="What problem are you trying to solve or understand?"/></div>
          <div style={{background:"#F2EFE9",border:"1.5px solid #D8D4CC",borderRadius:8,padding:"12px 14px",fontSize:13,color:"#6B6B7A",marginBottom:16}}>
            Typical turnaround: 48-hour response, 2-week scoping call, 30-day pilot launch.
          </div>
          <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={submit}>Submit Enquiry →</button>
        </WindowCard>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

const SponsorsPage = ({ setPage }) => (
  <div>
    <div className="page-wrap section">
      <div className="path-badge">/root/network/sponsors</div>
      <h1 style={{fontSize:48,marginBottom:8}}>Sponsors</h1>
      <p style={{fontSize:17,color:"#6B6B7A"}}>Companies and funds sponsoring research across frontier technology — every sponsor card shows the closed-loop ROI: research funded → researchers hired → products launched.</p>
      <hr className="divider"/>
      {/* Sponsor ROI data */}
      {(()=>{ const ROI = {'Andreessen Horowitz (a16z)': {'tracks': 14, 'researchers': 9, 'bounties': 42, 'products': 6, 'highlight': 'ReasonFlow raised $1.8M from a16z on Demo Day.'}, 'Microsoft Research': {'tracks': 8, 'researchers': 6, 'bounties': 19, 'products': 3, 'highlight': 'EvalEngine and FluxNet both cite MSFT-sponsored benchmarks.'}, 'Together AI': {'tracks': 5, 'researchers': 4, 'bounties': 12, 'products': 2, 'highlight': "AxonOS built on Together's open inference infrastructure."}, 'Hugging Face': {'tracks': 6, 'researchers': 5, 'bounties': 14, 'products': 3, 'highlight': 'AlignKit published open-source via HF Hub with 12K+ downloads.'}, 'ARCH Venture Partners': {'tracks': 5, 'researchers': 4, 'bounties': 8, 'products': 2, 'highlight': 'GenomeForge raised $3.4M from ARCH Venture Partners on Demo Day.'}, 'CoreWeave': {'tracks': 3, 'researchers': 4, 'bounties': 7, 'products': 2, 'highlight': 'DexBot and FluxNet both use CoreWeave compute credits for training.'}}; return (
      <div style={{display:"flex",flexDirection:"column",gap:18,marginBottom:44}}>
        {SEED_SPONSORS.map(s=>{
          const roi = ROI[s.name] || {};
          return (
          <WindowCard key={s.name} label={`SPONSOR: ${s.ticker}`}>
            <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>
              <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                  <div>
                    <h3 style={{fontSize:20,marginBottom:4}}>{s.name}</h3>
                    <span className="ftag">{s.category}</span>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontSize:22,fontWeight:700,color:"#E8323C"}}>{s.amount}</div>
                    <div style={{fontSize:12,color:"#6B6B7A"}}>{s.programs} programs</div>
                  </div>
                </div>
                <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:10}}>{s.why}</p>
                {roi.highlight && <div style={{fontSize:13,fontStyle:"italic",color:"#1C1C27",padding:"8px 12px",background:"#F9F5DC",borderRadius:8,border:"1.5px solid #1C1C27"}}>★ {roi.highlight}</div>}
              </div>
              {roi.tracks && (
                <div style={{flexShrink:0,minWidth:200}}>
                  <WindowCard label="SPONSOR_ROI.SYS" bodyClass="window-body window-body-yellow">
                    {[
                      {label:"Research tracks funded", value:roi.tracks},
                      {label:"Researchers hired",      value:roi.researchers},
                      {label:"Bounties completed",     value:roi.bounties},
                      {label:"Products launched",      value:roi.products},
                    ].map(r=>(
                      <div key={r.label} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid #D8D4CC",fontSize:13}}>
                        <span style={{color:"#6B6B7A"}}>{r.label}</span>
                        <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700,color:"#1C1C27"}}>{r.value}</span>
                      </div>
                    ))}
                  </WindowCard>
                </div>
              )}
            </div>
          </WindowCard>
          );
        })}
      </div>
      ); })()}

      {/* Sponsor ROI panel */}
      <WindowCard label="SPONSOR_ROI.SYS" bodyClass="window-body window-body-blue" style={{marginBottom:22}}>
        <h3 style={{fontSize:22,marginBottom:16}}>What Sponsors Get</h3>
        <div className="grid-3" style={{gap:16,marginBottom:20}}>
          {[
            {label:"Avg. Paper Downloads",value:"3,200",sub:"per sponsored paper"},
            {label:"Avg. Citations (12mo)",value:"84",   sub:"across indexed papers"},
            {label:"Researcher Reach",    value:"1,847", sub:"active network members"},
          ].map(s=><div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:22}}>{s.value}</div><div className="stat-sub">{s.sub}</div></div>)}
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {["Open-access papers under your brand","ARS-verified researcher talent","Real-time citation & download metrics","Cohort co-branding","Talent pipeline access","Protocol Briefing newsletter spotlight"].map(b=>(
            <span key={b} className="ftag" style={{fontSize:12}}>✓ {b}</span>
          ))}
        </div>
      </WindowCard>

      <WindowCard label="BECOME_SPONSOR.SYS" bodyClass="window-body window-body-yellow">
        <h3 style={{fontSize:24,marginBottom:12}}>Ready to Sponsor?</h3>
        <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>Research pilots from $20K. Full 6-month tracks from $100K. Cohort co-sponsorship from $250K. We match you to ARS-verified researchers within two weeks — across AI, robotics, biotech, and infrastructure.</p>
        <button className="btn btn-primary" onClick={()=>setPage("sponsor-onboarding")}>Start a Conversation →</button>
      </WindowCard>
    </div>
    <Footer setPage={setPage}/>
  </div>
);

// ═══════════════════════════════════════════════════════════
// TALENT PAGE
// ═══════════════════════════════════════════════════════════
const SEED_STARTUPS = [
  {
    id:"s_1", name:"Anthropic", sector:"AI & Agents", category:"Foundation Models & Safety",
    stage:"Series E", raisingAmount:"$750M", valuation:"$18B",
    desc:"Building safe, steerable AI. Constitutional AI and interpretability research form the technical foundation of every model Anthropic ships.",
    researchLineage:["Constitutional AI: Harmlessness from AI Feedback","Scaling Laws for Neural Language Models"],
    founders:[{name:"Dario Amodei",ars:9.1,lab:"Anthropic Alignment Science"},{name:"Daniela Amodei",ars:8.4,lab:"Anthropic Alignment Science"}],
    investors:["Spark Capital","Google","Salesforce Ventures"],
    github:"github.com/anthropics", demo:"anthropic.com",
    votes:2840, githubStars:4200, developerViews:18400, investorInterest:64,
    launches:["AlignKit"], openRoles:2,
  },
  {
    id:"s_2", name:"Boston Dynamics", sector:"Robotics", category:"Autonomous Robotics",
    stage:"Series C", raisingAmount:"$220M", valuation:"$1.1B",
    desc:"General-purpose robotic platforms for logistics, construction, and industrial environments. Diffusion-policy manipulation stack in production.",
    researchLineage:["End-to-End Learning for Robotic Manipulation via Diffusion Models"],
    founders:[{name:"Marc Raibert",ars:8.7,lab:"CMU Robotics Institute"}],
    investors:["Hyundai Motor Group","SoftBank"],
    github:"github.com/boston-dynamics", demo:"bostondynamics.com",
    votes:1640, githubStars:3100, developerViews:9200, investorInterest:38,
    launches:["DexBot"], openRoles:3,
  },
  {
    id:"s_3", name:"Recursion Pharmaceuticals", sector:"Biotech", category:"AI Drug Discovery",
    stage:"Series D", raisingAmount:"$350M", valuation:"$2.8B",
    desc:"Wet-lab automation meets ML at massive scale. Running millions of biological experiments per week to find novel therapeutics.",
    researchLineage:["CRISPR-Cas9 Genome Editing: Precision, Efficiency and Therapeutic Applications"],
    founders:[{name:"Chris Gibson",ars:8.2,lab:"Broad Institute"},{name:"Blake Borgeson",ars:7.8,lab:"Broad Institute"}],
    investors:["ARCH Venture Partners","Baillie Gifford","a16z bio"],
    github:"github.com/recursionpharma", demo:"recursion.com",
    votes:1210, githubStars:890, developerViews:6400, investorInterest:51,
    launches:["GenomeForge"], openRoles:2,
  },
  {
    id:"s_4", name:"Together AI", sector:"AI & Agents", category:"Open AI Infrastructure",
    stage:"Series B", raisingAmount:"$150M", valuation:"$1.25B",
    desc:"World's fastest open-source inference platform. Funds research community building the next generation of open foundation models.",
    researchLineage:["Scaling Laws for Neural Language Models","Evaluating Large Language Models Trained on Code"],
    founders:[{name:"Vipul Ved Prakash",ars:7.9,lab:"Stanford HAI"},{name:"Ce Zhang",ars:8.1,lab:"MIT CSAIL"}],
    investors:["Kleiner Perkins","Salesforce Ventures","NVIDIA"],
    github:"github.com/togethercomputer", demo:"together.ai",
    votes:1870, githubStars:5600, developerViews:22000, investorInterest:29,
    launches:["AxonOS","EvalEngine"], openRoles:3,
  },
  {
    id:"s_5", name:"CoreWeave", sector:"Infrastructure", category:"GPU Cloud",
    stage:"IPO Track", raisingAmount:"Public offering pending", valuation:"$23B",
    desc:"The AI hyperscaler. Purpose-built GPU cloud for the most compute-intensive training and inference workloads at scale.",
    researchLineage:["Scaling Laws for Neural Language Models"],
    founders:[{name:"Michael Intrator",ars:7.2,lab:"MIT CSAIL"}],
    investors:["Magnetar Capital","Coatue","NVIDIA"],
    github:"github.com/coreweave", demo:"coreweave.com",
    votes:2100, githubStars:2400, developerViews:14200, investorInterest:82,
    launches:["DexBot","FluxNet"], openRoles:4,
  },
  {
    id:"s_6", name:"Ethereum Foundation", sector:"Crypto & DeFi", category:"Blockchain Protocol",
    stage:"Non-profit", raisingAmount:"Community funded", valuation:null,
    desc:"Stewarding Ethereum — cryptography, consensus, data availability, and the EVM ecosystem. ZK research leading the next scaling wave.",
    researchLineage:["Scaling Laws for Neural Language Models"],
    founders:[{name:"Vitalik Buterin",ars:9.4,lab:"ETH Zurich"}],
    investors:["Self-funded / Ecosystem"],
    github:"github.com/ethereum", demo:"ethereum.org",
    votes:3200, githubStars:11200, developerViews:41000, investorInterest:44,
    launches:["ProofLayer"], openRoles:2,
  },
  {
    id:"s_7", name:"Microsoft Research", sector:"Developer Tools", category:"Applied Research",
    stage:"Established", raisingAmount:"Strategic only", valuation:null,
    desc:"Accelerating scientific discovery across AI, quantum, and developer tooling. Publishing research that becomes the foundation of commercial products.",
    researchLineage:["Evaluating Large Language Models Trained on Code","Scaling Laws for Neural Language Models"],
    founders:[{name:"Peter Lee",ars:8.5,lab:"Stanford HAI"}],
    investors:["Microsoft (internal)"],
    github:"github.com/microsoft", demo:"research.microsoft.com",
    votes:980, githubStars:7800, developerViews:12800, investorInterest:17,
    launches:["EvalEngine","FluxNet"], openRoles:4,
  },
];

const TechMarketplacePage = ({ setPage, user, showToast }) => {
  const [sector,      setSector]      = useState("All");
  const [sortBy,      setSortBy]      = useState("investorInterest");
  const [interestReg, setInterestReg] = useState({});   // { startupId: true }
  const [bookmarked,  setBookmarked]  = useState({});

  const SECTORS = ["All","AI & Agents","Robotics","Biotech","Crypto & DeFi","Developer Tools","Infrastructure","Climate & Energy"];
  const SORTS   = [["investorInterest","⬡ Investor Interest"],["votes","▲ Top Voted"],["developerViews","👁 Developer Interest"],["githubStars","★ GitHub Stars"]];

  const filtered = (sector==="All" ? SEED_STARTUPS : SEED_STARTUPS.filter(s=>s.sector===sector))
    .sort((a,b)=> b[sortBy]||0 - a[sortBy]||0);

  const registerInterest = (startup) => {
    if (!user) { showToast("Sign in to register investor interest.","error"); return; }
    if (interestReg[startup.id]) { showToast("Interest already registered.","info"); return; }
    setInterestReg(r=>({...r,[startup.id]:true}));
    showToast(`✓ Investor interest registered for ${startup.name}. Founders will be notified.`,"success");
  };

  const toggleBookmark = (id) => {
    if (!user) { showToast("Sign in to bookmark.","error"); return; }
    setBookmarked(b=>({...b,[id]:!b[id]}));
    showToast(bookmarked[id]?"Removed from bookmarks.":"Saved to bookmarks.","success");
  };

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/startups</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Startup Marketplace</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>Research-backed startups raising funding across frontier technology. Register investor interest, track research lineage, and discover founders before the market does.</p>
        <hr className="divider"/>

        {/* Stats */}
        <div className="grid-4" style={{gap:14,marginBottom:28}}>
          {[
            {label:"Startups Listed",      value:SEED_STARTUPS.length},
            {label:"Total Raising",         value:"$1.4B+"},
            {label:"Avg. Founder ARS",      value:(SEED_STARTUPS.reduce((a,s)=>a+s.founders[0].ars,0)/SEED_STARTUPS.length).toFixed(1)},
            {label:"Investor Intros Made",  value:"142"},
          ].map(s=>(
            <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:20}}>{s.value}</div></div>
          ))}
        </div>

        {/* Filters */}
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10}}>
          {SECTORS.map(s=>(
            <button key={s} className={sector===s?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"}
              style={sector===s?{background:"#F5D94E"}:{}} onClick={()=>setSector(s)}>{s}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:24,justifyContent:"flex-end"}}>
          {SORTS.map(([k,l])=>(
            <button key={k} className={sortBy===k?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"}
              style={sortBy===k?{background:"#F5D94E"}:{fontSize:12}} onClick={()=>setSortBy(k)}>{l}</button>
          ))}
        </div>

        {/* Startup cards */}
        {filtered.map(startup=>(
          <WindowCard key={startup.id} label={`STARTUP: ${startup.name.toUpperCase().replace(/\s+/g,"-")}`} style={{marginBottom:18}}>
            <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>

              {/* Left: identity + research */}
              <div style={{flex:1,minWidth:260}}>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10,flexWrap:"wrap"}}>
                  <h3 style={{fontSize:21,marginBottom:0}}>{startup.name}</h3>
                  <span className="topic-pill">{startup.sector}</span>
                  <span className="ftag" style={{background:"#EAF0F6",fontSize:11}}>{startup.category}</span>
                </div>
                <p style={{fontSize:13,color:"#1C1C27",lineHeight:1.7,marginBottom:12}}>{startup.desc}</p>

                {/* Founders */}
                <div style={{marginBottom:12}}>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:6}}>FOUNDERS</div>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                    {startup.founders.map(f=>(
                      <div key={f.name} style={{display:"flex",alignItems:"center",gap:6,padding:"5px 10px",border:"1.5px solid #1C1C27",borderRadius:7,background:"#F9F5DC"}}>
                        <span style={{fontSize:13,fontWeight:600}}>{f.name.split(" ").slice(-1)[0]}</span>
                        <span style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:"#E8323C",fontWeight:700}}>ARS {f.ars}</span>
                        <span style={{fontSize:10,color:"#6B6B7A"}}>{f.lab}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Research lineage */}
                <div style={{marginBottom:12}}>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:6}}>RESEARCH LINEAGE</div>
                  {startup.researchLineage.map(title=>{
                    const paper = SEED_PAPERS.find(p=>p.title===title);
                    return (
                      <div key={title} className="archive-row" style={{padding:"6px 10px",marginBottom:3,cursor:paper?"pointer":"default"}}
                        onClick={()=>paper&&setPage(`paper:${paper.id}`)}>
                        <IconPaperSmall/>
                        <span style={{fontSize:12,marginLeft:8}}>{title.slice(0,65)}{title.length>65?"…":""}</span>
                        {paper&&<span style={{marginLeft:"auto",fontSize:11,color:"#6B6B7A",fontFamily:"'Space Mono',monospace",flexShrink:0}}>{paper.citations} cites</span>}
                      </div>
                    );
                  })}
                </div>

                {/* Investors */}
                <div>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:6}}>CURRENT INVESTORS</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    {startup.investors.map(i=><span key={i} className="ftag" style={{fontSize:11}}>{i}</span>)}
                  </div>
                </div>
              </div>

              {/* Right: raise + metrics + actions */}
              <div style={{flexShrink:0,minWidth:200,display:"flex",flexDirection:"column",gap:12}}>

                {/* Raise info */}
                <WindowCard label="RAISE.SYS" bodyClass="window-body window-body-yellow">
                  <div style={{marginBottom:4}}>
                    <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"#6B6B7A",marginBottom:4}}>STAGE</div>
                    <div style={{fontSize:14,fontWeight:700}}>{startup.stage}</div>
                  </div>
                  <div style={{marginBottom:startup.valuation?8:0}}>
                    <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"#6B6B7A",marginBottom:4}}>RAISING</div>
                    <div style={{fontSize:16,fontWeight:700,color:"#E8323C"}}>{startup.raisingAmount}</div>
                  </div>
                  {startup.valuation&&(
                    <div>
                      <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"#6B6B7A",marginBottom:4}}>VALUATION</div>
                      <div style={{fontSize:13,fontWeight:600}}>{startup.valuation}</div>
                    </div>
                  )}
                </WindowCard>

                {/* Metrics */}
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  {[
                    {label:"Votes",         value:startup.votes.toLocaleString(),        color:"#E8323C"},
                    {label:"GitHub ★",      value:`+${startup.githubStars.toLocaleString()}`, color:"#1C1C27"},
                    {label:"Dev Views",     value:startup.developerViews.toLocaleString(),color:"#6B6B7A"},
                    {label:"Investors",     value:startup.investorInterest+(interestReg[startup.id]?1:0), color:"#15803D"},
                  ].map(m=>(
                    <div key={m.label} style={{padding:"8px 10px",border:"1.5px solid #D8D4CC",borderRadius:7,background:"#fff"}}>
                      <div style={{fontFamily:"'Space Mono',monospace",fontSize:9,color:"#6B6B7A",marginBottom:3,letterSpacing:"0.05em"}}>{m.label.toUpperCase()}</div>
                      <div style={{fontSize:14,fontWeight:700,color:m.color}}>{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  <button className="btn btn-primary btn-sm" style={{justifyContent:"center"}}
                    onClick={()=>setPage(`launch-detail:${SEED_LAUNCHES.find(l=>l.founders.some(f=>startup.founders.some(sf=>sf.name===f.name)))?.id||"l001"}`)}>
                    View Startup →
                  </button>
                  <button
                    className={interestReg[startup.id]?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"}
                    style={{...interestReg[startup.id]?{background:"#D4EDDA"}:{},justifyContent:"center"}}
                    onClick={()=>registerInterest(startup)}>
                    {interestReg[startup.id]?"✓ Interest Registered":"⬡ Register Investor Interest"}
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{...bookmarked[startup.id]?{background:"#F5D94E"}:{},justifyContent:"center"}}
                    onClick={()=>toggleBookmark(startup.id)}>
                    {bookmarked[startup.id]?"★ Saved":"☆ Bookmark"}
                  </button>
                </div>

                {/* Links */}
                <div style={{display:"flex",gap:8}}>
                  <a href={`https://${startup.github}`} target="_blank" rel="noreferrer" style={{flex:1}}>
                    <button className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center",fontSize:11}}>GitHub ↗</button>
                  </a>
                  <a href={`https://${startup.demo}`} target="_blank" rel="noreferrer" style={{flex:1}}>
                    <button className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center",fontSize:11}}>Demo ↗</button>
                  </a>
                </div>
              </div>
            </div>
          </WindowCard>
        ))}

        {/* List your startup CTA */}
        <WindowCard label="LIST_YOUR_STARTUP.SYS" bodyClass="window-body window-body-yellow" style={{marginTop:14}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:20}}>
            <div>
              <h3 style={{fontSize:22,marginBottom:8}}>List Your Startup</h3>
              <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,maxWidth:500}}>Research-backed startups can list on the Startup Marketplace to reach AthenaX investors, terminal subscribers, and developer communities. ARS-scored founders get priority placement.</p>
            </div>
            <button className="btn btn-primary" onClick={()=>setPage("sponsor-onboarding")}>Apply to List →</button>
          </div>
        </WindowCard>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// FUNDING PAGE
// ═══════════════════════════════════════════════════════════
const FundingPage = ({ setPage }) => (
  <div>
    <div className="page-wrap section">
      <div className="path-badge">/root/funding</div>
      <h1 style={{fontSize:48,marginBottom:8}}>Research Funding Engine</h1>
      <p style={{fontSize:17,color:"#6B6B7A"}}>How AthenaX generates revenue and distributes value across the network.</p>
      <hr className="divider"/>
      <div className="grid-3" style={{gap:20,marginBottom:44}}>
        {[
          {label:"SPONSORED_PROGRAMS",title:"Sponsored Programs",   pct:"45%",  desc:"Technology companies and infrastructure providers fund multi-month research tracks. Researchers earn grants. Papers publish open-access. Sponsors get credentialed research output under their brand."},
          {label:"BOUNTIES",          title:"Research Bounties",    pct:"25%",  desc:"One-off challenges posted by sponsors. Open to all ARS-verified researchers. Fast capital for fast ideas."},
          {label:"COHORT_FEES",       title:"Builder Cohort Fees",  pct:"15%",  desc:"Sponsors pay to participate in Builder Cohorts. Access to pre-vetted research and builder talent."},
          {label:"TERMINAL_SUBS",     title:"Terminal Subscriptions",pct:"10%", desc:"VCs, corporate strategy teams, and lab directors subscribe for access to the Research Terminal and private research digests across frontier sectors."},
          {label:"TALENT_PLACEMENT",  title:"Talent Placement",     pct:"3%",   desc:"Fee when researchers are placed at technology companies or labs via the Startup Marketplace."},
          {label:"STARTUP_EQUITY",    title:"Startup Equity",       pct:"5–8%", desc:"AthenaX takes a 5–8% equity stake in cohort-incubated AI startups. Long-term upside fully aligned with the network."},
        ].map(s=>{ const FundingIcon = FUNDING_ICONS[s.label]; return (
          <WindowCard key={s.label} label={`>_ ${s.label}`}>
            <div className="icon-tile icon-tile-yellow">{FundingIcon && <FundingIcon/>}</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <h3 style={{fontSize:18}}>{s.title}</h3>
              <span style={{fontFamily:"'Space Mono',monospace",fontSize:16,fontWeight:700,color:"#E8323C"}}>{s.pct}</span>
            </div>
            <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6}}>{s.desc}</p>
          </WindowCard>
        ); })}
      </div>
      <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
        <button className="btn btn-primary" onClick={()=>setPage("bounties")}>View Bounties →</button>
        <button className="btn btn-outline" onClick={()=>setPage("business-model")}>Business Model</button>
      </div>
    </div>
    <Footer setPage={setPage}/>
  </div>
);

// ═══════════════════════════════════════════════════════════
// BOUNTIES PAGE
// ═══════════════════════════════════════════════════════════
const BountiesPage = ({ setPage, user, showToast }) => {
  const [applying,setApplying] = useState(null);
  const handleApply = (b) => {
    if(!user){showToast("Sign in to apply for bounties.","error");return;}
    setApplying(b.id);
    setTimeout(()=>{
      const apps=dbRead(DB_KEYS.APPLICATIONS);
      const exists=apps.find(a=>a.userId===user.id&&a.bountyId===b.id);
      if(exists){showToast("Already applied.","info");setApplying(null);return;}
      dbWrite(DB_KEYS.APPLICATIONS,[...apps,{id:dbUid("app"),userId:user.id,bountyId:b.id,status:"pending",appliedAt:dbNow()}]);
      showToast(`Applied for: ${b.title}`,"success"); setApplying(null);
    },500);
  };
  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/funding/bounties</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Open Bounties</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>Open research challenges posted by protocol sponsors.</p>
        <hr className="divider"/>
        <div style={{display:"flex",gap:22,flexDirection:"column"}}>
          {SEED_BOUNTIES.map(b=>(
            <WindowCard key={b.id} label={`BOUNTY: ${b.id}`} bodyClass="window-body window-body-blue">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12,marginBottom:14}}>
                <div>
                  <h3 style={{fontSize:20,marginBottom:6}}>{b.title}</h3>
                  <div style={{display:"flex",gap:8}}>
                    <span className="topic-pill">{b.topic}</span>
                    <span className="ftag">{b.sponsor}</span>
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:28,fontWeight:700,color:"#E8323C"}}>{b.reward}</div>
                  <div style={{fontSize:12,color:"#6B6B7A"}}>Deadline: {b.deadline}</div>
                </div>
              </div>
              <hr className="divider-sm"/>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:13,color:"#6B6B7A"}}>{b.applicants} applicants</span>
                <button className="btn btn-primary btn-sm" onClick={()=>handleApply(b)} disabled={applying===b.id}>
                  {applying===b.id?<span className="spinner"/>:"Apply →"}
                </button>
              </div>
            </WindowCard>
          ))}
        </div>
        <div style={{marginTop:44}}>
          <WindowCard label="POST_BOUNTY.SYS" bodyClass="window-body window-body-yellow">
            <h3 style={{fontSize:22,marginBottom:10}}>Post a Bounty</h3>
            <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:18}}>Protocols post research challenges. Researchers compete. Best work gets funded.</p>
            <button className="btn btn-primary" onClick={()=>setPage("post-bounty")}>Post a Bounty →</button>
          </WindowCard>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// POST BOUNTY PAGE
// ═══════════════════════════════════════════════════════════
const PostBountyPage = ({ setPage, user, showToast }) => {
  const [form,setForm] = useState({title:"",sponsor:"",reward:"",deadline:"",topic:"ZK Proofs"});
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));
  const submit = () => {
    if(!user||user.role!=="sponsor"){showToast("Only sponsors can post bounties.","error");return;}
    if(!form.title||!form.reward){showToast("Please fill in all fields.","error");return;}
    showToast("Bounty posted! (Demo — not persisted)","success"); setPage("bounties");
  };
  return (
    <div>
      <div className="page-wrap section" style={{maxWidth:640}}>
        <div className="path-badge">/root/funding/post-bounty</div>
        <h1 style={{fontSize:42,marginBottom:8}}>Post a Bounty</h1>
        <p style={{fontSize:16,color:"#6B6B7A",marginBottom:0}}>Sponsors only. Define a research challenge and reward.</p>
        <hr className="divider"/>
        <WindowCard label="NEW_BOUNTY.FORM">
          <div className="inp-group"><label className="inp-label">Bounty Title</label><input className="inp" value={form.title} onChange={set("title")} placeholder="ZK proof optimization for…"/></div>
          <div className="inp-group"><label className="inp-label">Sponsor Name</label><input className="inp" value={form.sponsor} onChange={set("sponsor")} placeholder="Your protocol name"/></div>
          <div className="inp-group"><label className="inp-label">Reward (USD)</label><input className="inp" value={form.reward} onChange={set("reward")} placeholder="$25,000"/></div>
          <div className="inp-group"><label className="inp-label">Deadline</label><input className="inp" type="date" value={form.deadline} onChange={set("deadline")}/></div>
          <div className="inp-group">
            <label className="inp-label">Research Topic</label>
            <select className="inp" value={form.topic} onChange={set("topic")}>
              {["ZK Proofs","DAO Governance","DeFi","Tokenomics","Autonomous AI Agents","Protocol Economics","Security","AI Governance"].map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
          <button className="btn btn-primary" style={{width:"100%",marginTop:8,justifyContent:"center"}} onClick={submit}>Post Bounty →</button>
        </WindowCard>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// COHORTS PAGE
// ═══════════════════════════════════════════════════════════
const CohortsPage = ({ setPage }) => {
  const topics = ["Autonomous AI Agents","Robotic Manipulation","Synthetic Biology / Biotech","AI Safety & Alignment","Developer Infrastructure","Distributed Training Systems","Model Evaluation","Computational Genomics"];
  const [sel,setSel] = useState(null);
  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/funding/cohorts</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Builder Cohorts</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>The AthenaX incubation program. Research enters. Funded companies emerge. AthenaX invests $150–250K for 5–8% equity per team.</p>
        <hr className="divider"/>
        <WindowCard label="COHORT_01: CURRENT" bodyClass="window-body window-body-yellow" style={{marginBottom:22}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:16}}>
            <div>
              <div style={{fontSize:11,fontFamily:"'Space Mono',monospace",letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:4}}>NOW RUNNING</div>
              <h3 style={{fontSize:28,marginBottom:8}}>Cohort 13 — Frontier Technology</h3>
              <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,maxWidth:480}}>Eight teams building research-grounded products across AI, robotics, biotech, and developer infrastructure. Funded by a16z, Microsoft Research, CoreWeave, and Together AI. 12-week intensive. AthenaX invests $150–250K per team.</p>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{fontSize:11,fontFamily:"'Space Mono',monospace",color:"#6B6B7A",marginBottom:4}}>PRIZE POOL</div>
              <div style={{fontSize:36,fontWeight:700,color:"#E8323C"}}>$240K</div>
            </div>
          </div>
          <hr className="divider-sm"/>
          <button className="btn btn-primary" onClick={()=>setPage("apply-cohort")}>Apply to Cohort →</button>
        </WindowCard>

        <h2 style={{fontSize:28,marginBottom:18}}>Research Tracks</h2>
        <div className="grid-3" style={{gap:18}}>
          {topics.map(t=>(
            <div key={t} className={`archive-row${sel===t?" active":""}`} style={{cursor:"pointer"}} onClick={()=>setSel(sel===t?null:t)}>
              <div style={{flex:1}}>
                <div className="archive-title" style={{fontSize:15}}>{t}</div>
                {sel===t && <div className="archive-meta">12 weeks · $20K research grant · ARS 6.5+ required · AthenaX takes 5–8% equity</div>}
              </div>
              <span>{sel===t?"▲":"▼"}</span>
            </div>
          ))}
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// APPLY COHORT PAGE
// ═══════════════════════════════════════════════════════════
const ApplyCohortPage = ({ setPage, user, showToast }) => {
  const [form,setForm] = useState({name:user?.name||"",email:user?.email||"",track:"Autonomous AI Agents",why:"",project:""});
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));
  const submit = () => {
    if(!form.why||!form.project){showToast("Please complete all fields.","error");return;}
    showToast("Application submitted! (Demo)","success"); setPage("cohorts");
  };
  return (
    <div>
      <div className="page-wrap section" style={{maxWidth:640}}>
        <div className="path-badge">/root/apply</div>
        <h1 style={{fontSize:42,marginBottom:8}}>Apply to AthenaX</h1>
        <p style={{fontSize:16,color:"#6B6B7A",marginBottom:0}}>Researchers, builders, and cohort applicants.</p>
        <hr className="divider"/>
        <WindowCard label="APPLICATION.FORM">
          <div className="inp-group"><label className="inp-label">Full Name</label><input className="inp" value={form.name} onChange={set("name")} placeholder="Dr. Jane Smith"/></div>
          <div className="inp-group"><label className="inp-label">Email</label><input className="inp" type="email" value={form.email} onChange={set("email")} placeholder="jane@university.edu"/></div>
          <div className="inp-group">
            <label className="inp-label">Research Track</label>
            <select className="inp" value={form.track} onChange={set("track")}>
              {["Autonomous AI Agents","Robotic Manipulation","Synthetic Biology / Biotech","AI Safety & Alignment","Developer Infrastructure","Distributed Training Systems","Model Evaluation","Computational Genomics"].map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="inp-group"><label className="inp-label">Project Idea</label><textarea className="inp" rows={3} value={form.project} onChange={set("project")} placeholder="What are you building?"/></div>
          <div className="inp-group"><label className="inp-label">Why AthenaX?</label><textarea className="inp" rows={3} value={form.why} onChange={set("why")} placeholder="Why do you want to join?"/></div>
          <button className="btn btn-primary" style={{width:"100%",marginTop:8,justifyContent:"center"}} onClick={submit}>Submit Application →</button>
        </WindowCard>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};



// ═══════════════════════════════════════════════════════════
// RESEARCHERS PAGE — browse + filter ARS-scored researchers
// ═══════════════════════════════════════════════════════════
const ResearchersPage = ({ setPage, user, showToast }) => {
  const allResearchers = SEED_RESEARCHERS;
  const allTopics = ["All", ...Array.from(new Set(SEED_PAPERS.map(p => p.topic)))];
  const [topicFilter, setTopicFilter] = useState("All");
  const [sortBy, setSortBy] = useState("ars");
  const [search, setSearch] = useState("");

  const filtered = allResearchers
    .filter(r => {
      const matchSearch = !search || r.name.toLowerCase().includes(search.toLowerCase()) || r.lab.toLowerCase().includes(search.toLowerCase()) || r.university.toLowerCase().includes(search.toLowerCase());
      const matchTopic = topicFilter === "All" || SEED_PAPERS.some(p => (p.authorIds||[]).includes(r.userId) && p.topic === topicFilter);
      return matchSearch && matchTopic;
    })
    .sort((a,b) => {
      if (sortBy === "ars")       return calcARS(b) - calcARS(a);
      if (sortBy === "citations") return (b.citations||0) - (a.citations||0);
      if (sortBy === "reviews")   return (b.peerReviews||0) - (a.peerReviews||0);
      return 0;
    });

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/researchers</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Researchers</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>Browse ARS-scored researchers across AI, robotics, biotech, and developer tools. Every profile is verified through indexed publications, peer reviews, and bounty completions.</p>
        <hr className="divider"/>

        {/* Network stats */}
        <div className="grid-4" style={{gap:14,marginBottom:32}}>
          {[
            {label:"Indexed Researchers", value:SEED_RESEARCHERS.length},
            {label:"Avg. ARS Score",      value:(SEED_RESEARCHERS.reduce((a,r)=>a+calcARS(r),0)/SEED_RESEARCHERS.length).toFixed(1)},
            {label:"Open to Hire",        value:Math.ceil(SEED_RESEARCHERS.length*0.6)},
            {label:"Cohort Eligible",     value:SEED_RESEARCHERS.filter(r=>calcARS(r)>=6.5).length},
          ].map(s=>(
            <div key={s.label} className="stat-card">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value" style={{fontSize:20}}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Search + filters */}
        <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
          <input className="inp" style={{flex:1,minWidth:200,padding:"9px 14px",fontSize:14}} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name, lab, or university…"/>
          <div style={{display:"flex",gap:8}}>
            {[["ars","ARS Score"],["citations","Citations"],["reviews","Peer Reviews"]].map(([k,l])=>(
              <button key={k} className={sortBy===k?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"} style={sortBy===k?{background:"#F5D94E"}:{}} onClick={()=>setSortBy(k)}>{l}</button>
            ))}
          </div>
        </div>
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:28}}>
          {allTopics.map(t=>(
            <button key={t} className={topicFilter===t?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"} style={topicFilter===t?{background:"#F5D94E"}:{}} onClick={()=>setTopicFilter(t)}>{t}</button>
          ))}
        </div>

        {/* Researcher list */}
        <WindowCard label="RESEARCHER_DIRECTORY.SYS">
          {filtered.length===0 && <p style={{color:"#6B6B7A",fontSize:14}}>No researchers matched your filters.</p>}
          {filtered.map((r,i)=>{
            const ars = calcARS(r);
            const papers = SEED_PAPERS.filter(p=>(p.authorIds||[]).includes(r.userId));
            const openToHire = ars >= 5.0;
            const cohortEligible = ars >= 6.5;
            return (
              <div key={r.id} className="lb-row" style={{padding:"16px 18px",cursor:"pointer"}}
                onClick={()=>setPage("profile")}>
                <div className="lb-rank" style={{color:i===0?"#E8323C":"#6B6B7A"}}>#{i+1}</div>
                <div className="lb-avatar" style={{width:40,height:40,fontSize:15}}>{r.name.charAt(0)}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                    <div className="lb-name" style={{fontSize:15}}>{r.name}</div>
                    {openToHire    && <span className="ftag" style={{background:"#D4EDDA",fontSize:10}}>Open to Hire</span>}
                    {cohortEligible && <span className="ftag" style={{background:"#F5D94E",fontSize:10}}>Cohort Eligible</span>}
                  </div>
                  <div className="lb-meta">{r.university} · {r.lab}</div>
                  <div style={{fontSize:12,color:"#6B6B7A",marginTop:3}}>{r.bio}</div>
                  {papers.length>0 && (
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:6}}>
                      {papers.slice(0,2).map(p=><span key={p.id} className="topic-pill" style={{fontSize:10,padding:"2px 8px"}}>{p.topic}</span>)}
                    </div>
                  )}
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div className="lb-ars" style={{fontSize:20}}>{ars.toFixed(1)}</div>
                  <div style={{fontSize:10,fontFamily:"'Space Mono',monospace",color:"#6B6B7A",marginTop:2}}>ARS</div>
                  <div style={{fontSize:11,color:"#6B6B7A",marginTop:4}}>{(r.citations||0).toLocaleString()} cites</div>
                  <FollowButton user={user} type="researcher" targetId={r.id} targetName={r.name} showToast={()=>{}} size="sm"/>
                </div>
              </div>
            );
          })}
        </WindowCard>

        {/* CTA panels */}
        <div className="grid-2" style={{gap:22,marginTop:22}}>
          <WindowCard label="HIRE_RESEARCHERS.SYS" bodyClass="window-body window-body-yellow">
            <h3 style={{fontSize:20,marginBottom:8}}>Hiring Researchers?</h3>
            <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:16}}>Post a role and reach ARS-verified researchers across frontier technology sectors. Free for active sponsors. External companies pay a 15% placement fee on hire.</p>
            <button className="btn btn-primary btn-sm" onClick={()=>setPage("talent")}>Browse Startup Marketplace →</button>
          </WindowCard>
          <WindowCard label="ARE_YOU_A_RESEARCHER.SYS" bodyClass="window-body window-body-blue">
            <h3 style={{fontSize:20,marginBottom:8}}>Are You a Researcher?</h3>
            <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:16}}>Build your ARS score. Get discovered by AI companies. Apply to Builder Cohorts. Launch your startup on AthenaX.</p>
            <button className="btn btn-outline btn-sm" onClick={()=>setPage("apply-cohort")}>Claim Your Profile →</button>
          </WindowCard>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};


// ═══════════════════════════════════════════════════════════
// LAUNCH DETAIL PAGE — individual startup page
// ═══════════════════════════════════════════════════════════
const LaunchDetailPage = ({ launchId, setPage, user, showToast }) => {
  const launch = SEED_LAUNCHES.find(l => l.id === launchId);
  const [voted, setVoted] = useState(false);
  const [voteCount, setVoteCount] = useState(launch?.votes || 0);

  if (!launch) return <div className="page-wrap section"><p>Launch not found.</p><button className="link-arrow" onClick={()=>setPage("launch")}>← Back to Launch</button></div>;

  const handleVote = () => {
    if (!user) { showToast("Sign in to upvote.", "error"); return; }
    if (voted)  { showToast("Already upvoted.", "info"); return; }
    setVoted(true); setVoteCount(v => v+1); showToast(`Upvoted ${launch.name}!`, "success");
  };

  const linkedPapers = SEED_PAPERS.filter(p => launch.papers.includes(p.title));

  return (
    <div>
      <div className="page-wrap section">
        <SEOMeta
          title={`${launch.name} — ${launch.category} | AthenaX Launch`}
          description={`${launch.name} launched on AthenaX. Built by ARS-scored researchers. ${launch.desc.slice(0,120)}`}
          type="product"
        />
        <button className="link-arrow" onClick={()=>setPage("launch")} style={{marginBottom:20}}>← Back to Launch</button>
        <div className="path-badge">/root/launch/{toSlug(launch.name)}</div>

        {/* Header */}
        <div style={{display:"flex",alignItems:"flex-start",gap:20,marginBottom:20,flexWrap:"wrap"}}>
          <div style={{width:64,height:64,borderRadius:12,border:"2px solid #1C1C27",background:"#F9F5DC",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,fontWeight:700,flexShrink:0}}>
            {launch.name.charAt(0)}
          </div>
          <div style={{flex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap",marginBottom:6}}>
              <h1 style={{fontSize:36,marginBottom:0}}>{launch.name}</h1>
              <span className="topic-pill">{launch.category}</span>
              <span className="ftag" style={{background:launch.stage==="Seed"?"#D4EDDA":"#EAF0F6"}}>{launch.stage}</span>
              <span className="ftag" style={{background:"#F9F5DC",color:"#15803D",fontWeight:700}}>{launch.funding}</span>
            </div>
            <p style={{fontSize:16,color:"#6B6B7A",lineHeight:1.6}}>{launch.desc}</p>
          </div>
          <div style={{flexShrink:0,textAlign:"center"}}>
            <button
              className={voted ? "btn btn-ghost" : "btn btn-outline"}
              style={{...voted?{background:"#D4EDDA"}:{},flexDirection:"column",padding:"14px 22px"}}
              onClick={handleVote}>
              <div style={{fontSize:22,lineHeight:1}}>▲</div>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:14,fontWeight:700,color:"#E8323C",marginTop:4}}>{voteCount.toLocaleString()}</div>
            </button>
            <button className="btn btn-ghost btn-sm" style={{fontSize:11,padding:"5px 10px"}}
              onClick={()=>{navigator.clipboard&&navigator.clipboard.writeText(`${launch.name} | athenax.io/launch/${toSlug(launch.name)}`);showToast("Link copied!","success");}}>⬡ Share</button>
          </div>
        </div>

        <hr className="divider"/>

        <div className="grid-2" style={{gap:22}}>
          {/* Left column */}
          <div>
            {/* Research lineage */}
            <WindowCard label="RESEARCH_LINEAGE.SYS" style={{marginBottom:22}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:12}}>THIS PRODUCT IS BUILT ON</div>
              {linkedPapers.length>0 ? linkedPapers.map(p=>(
                <div key={p.id} className="archive-row" style={{marginBottom:8,cursor:"pointer"}} onClick={()=>setPage(`paper:${p.id}`)}>
                  <IconPaperSmall/>
                  <div style={{flex:1,marginLeft:8}}>
                    <div className="archive-title" style={{fontSize:13}}>{p.title}</div>
                    <div className="archive-meta">{p.year} // {p.topic} // {p.citations} cites</div>
                  </div>
                  <span style={{color:"#6B6B7A",fontSize:14}}>→</span>
                </div>
              )) : (
                <p style={{fontSize:13,color:"#6B6B7A"}}>Research lineage indexed. {launch.papers.join(", ")}</p>
              )}
            </WindowCard>

            {/* Tags + sponsors */}
            <WindowCard label="ECOSYSTEM.SYS" bodyClass="window-body window-body-blue" style={{marginBottom:22}}>
              <div style={{marginBottom:12}}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:8}}>RESEARCH AREAS</div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {launch.tags.map(t=><button key={t} className="topic-pill" style={{cursor:"pointer",border:"none",fontFamily:"'Space Grotesk',sans-serif"}} onClick={()=>setPage(`terminal:topic:${t}`)}>{t}</button>)}
                </div>
              </div>
              <hr className="divider-sm"/>
              <div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:8}}>INFRASTRUCTURE SPONSORS</div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {launch.sponsors.map(s=><span key={s} className="ftag" style={{background:"#fff"}}>✦ {s}</span>)}
                </div>
              </div>
            </WindowCard>

            {/* Links */}
            <WindowCard label="LINKS.SYS">
              {[{label:"GitHub Repository", url:launch.github, color:"#1C1C27"},
                {label:"Live Demo",         url:launch.demo,   color:"#E8323C"}].map(l=>(
                <div key={l.label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #D8D4CC"}}>
                  <span style={{fontSize:14,fontWeight:600}}>{l.label}</span>
                  <a href={`https://${l.url}`} target="_blank" rel="noreferrer" style={{fontFamily:"'Space Mono',monospace",fontSize:12,color:l.color}}>↗ {l.url}</a>
                </div>
              ))}
            </WindowCard>
          </div>

          {/* Right column */}
          <div>
            {/* Founders */}
            <WindowCard label="FOUNDERS.SYS" style={{marginBottom:22}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>ARS-VERIFIED FOUNDERS</div>
              {launch.founders.map(f=>(
                <div key={f.name} className="lb-row" style={{cursor:"pointer",padding:"12px 0"}} onClick={()=>setPage("researchers")}>
                  <div className="lb-avatar" style={{width:40,height:40,fontSize:15}}>{f.name.charAt(0)}</div>
                  <div style={{flex:1}}>
                    <div className="lb-name">{f.name}</div>
                    <div className="lb-meta">{f.lab}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontFamily:"'Space Mono',monospace",fontSize:14,fontWeight:700,color:"#E8323C"}}>ARS {f.ars}</div>
                  </div>
                </div>
              ))}
            </WindowCard>

            {/* Metrics */}
            <WindowCard label="METRICS.SYS" style={{marginBottom:22}}>
              <div className="grid-2" style={{gap:12}}>
                {[
                  {label:"Launch Votes",   value:voteCount.toLocaleString()},
                  {label:"Funding",        value:launch.funding},
                  {label:"Stage",          value:launch.stage},
                  {label:"Founded",        value:launch.founded},
                ].map(s=>(
                  <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:18}}>{s.value}</div></div>
                ))}
              </div>
            </WindowCard>

            {/* Investor + talent CTAs */}
            <WindowCard label="ACTIONS.SYS" bodyClass="window-body window-body-yellow">
              <div style={{display:"flex",flexDirection:"column",gap:10}}>
                <button className="btn btn-primary" style={{justifyContent:"center"}} onClick={()=>{ showToast("Investor interest registered. Founders will be notified.", "success"); }}>
                  ★ Register Investor Interest
                </button>
                <BookmarkButton user={user} launch={launch} showToast={showToast} size="sm"/>
                <button className="btn btn-outline" style={{justifyContent:"center",marginTop:4}} onClick={()=>setPage("talent")}>
                  Startup Marketplace →
                </button>
                <button className="btn btn-ghost btn-sm" style={{justifyContent:"center"}} onClick={()=>setPage("terminal")}>
                  Research in Terminal →
                </button>
              </div>
            </WindowCard>

            {/* B2B: Developer Activity */}
            <WindowCard label="DEVELOPER_ACTIVITY.SYS" style={{marginTop:20}} bodyClass="window-body window-body-blue">
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:12}}>SINCE LAUNCH</div>
              {[
                {label:"Developer views",      value:launch.devViews?.toLocaleString()  || "—"},
                {label:"GitHub stars gained",  value:`+${launch.githubStars || 0}`},
                {label:"Bookmarks",            value:Math.floor((launch.votes||0)*0.4)},
                {label:"Discussion comments",  value:launch.comments?.length || 0},
              ].map(r=>(
                <div key={r.label} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #D8D4CC",fontSize:13}}>
                  <span style={{color:"#6B6B7A"}}>{r.label}</span>
                  <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700}}>{r.value}</span>
                </div>
              ))}
              <a href={`https://${launch.github}`} target="_blank" rel="noreferrer" style={{display:"block",marginTop:12}}>
                <button className="btn btn-outline btn-sm" style={{width:"100%",justifyContent:"center"}}>⌥ View on GitHub →</button>
              </a>
              <a href={`https://${launch.demo}`} target="_blank" rel="noreferrer">
                <button className="btn btn-primary btn-sm" style={{width:"100%",justifyContent:"center",marginTop:8}}>↗ Try This Product →</button>
              </a>
            </WindowCard>

            {/* B2B: Talent Pipeline */}
            <WindowCard label="TALENT_PIPELINE.SYS" style={{marginTop:20}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:12}}>HIRING VIA ATHENAX</div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:13}}>
                <span style={{color:"#6B6B7A"}}>Open roles</span>
                <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700}}>{launch.rolesOpen || 0}</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14,fontSize:13}}>
                <span style={{color:"#6B6B7A"}}>Filled via AthenaX</span>
                <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700,color:"#15803D"}}>{launch.rolesFilledViaAthenaX || 0}</span>
              </div>
              <button className="btn btn-outline btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={()=>setPage("talent")}>
                Browse All Startups →
              </button>
              {user && <button className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center",marginTop:6}} onClick={()=>showToast("Joining team interest registered!","success")}>
                + Express Interest in Joining
              </button>}
            </WindowCard>

            {/* B2B: Investor Signals */}
            <WindowCard label="INVESTOR_SIGNALS.SYS" style={{marginTop:20}} bodyClass="window-body window-body-yellow">
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:12}}>INVESTOR ACTIVITY</div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:13}}>
                <span style={{color:"#6B6B7A"}}>Interest registrations</span>
                <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700,color:"#E8323C"}}>{launch.investorRegs || 0}</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14,fontSize:13}}>
                <span style={{color:"#6B6B7A"}}>Terminal subscribers watching</span>
                <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700}}>{Math.floor((launch.investorRegs||0)*1.4)}</span>
              </div>
              <button className="btn btn-primary btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={()=>showToast("Investor interest registered. Founders will be notified.","success")}>
                ★ Register Investor Interest
              </button>
            </WindowCard>
          </div>
        </div>

        {/* Discussion */}
        <div style={{marginTop:32}}>
          <WindowCard label="DISCUSSION.SYS">
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:16}}>
              {launch.comments?.length || 0} COMMENTS — DEVELOPER & RESEARCHER DISCUSSION
            </div>
            {(launch.comments||[]).map((c,i)=>(
              <div key={i} style={{padding:"12px 0",borderBottom:"1px solid #D8D4CC",display:"flex",gap:12}}>
                <div style={{width:30,height:30,borderRadius:"50%",background:"#EAF0F6",border:"1.5px solid #1C1C27",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0}}>
                  {c.user.charAt(0)}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,fontFamily:"'Space Mono',monospace",color:"#6B6B7A",marginBottom:4}}>{c.user}</div>
                  <div style={{fontSize:14,color:"#1C1C27",lineHeight:1.6}}>{c.text}</div>
                </div>
              </div>
            ))}
            {user ? (
              <div style={{marginTop:14,display:"flex",gap:8}}>
                <input className="inp" style={{flex:1,padding:"8px 12px",fontSize:13}} placeholder="Add a technical comment or question…"/>
                <button className="btn btn-primary btn-sm" onClick={()=>showToast("Comment posted!","success")}>Post</button>
              </div>
            ) : (
              <p style={{fontSize:13,color:"#6B6B7A",marginTop:12}}>Sign in to join the discussion.</p>
            )}
          </WindowCard>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// LAUNCH PAGE — AthenaX startup discovery platform
// ═══════════════════════════════════════════════════════════
const TOPIC_META = {
  "ai-agents":    {label:"AI & Agents",     desc:"Autonomous AI agents, multi-agent systems, and LLM orchestration frameworks.",                         sector:"AI & Agents"},
  "robotics":     {label:"Robotics",         desc:"Robotic manipulation, locomotion, perception, and autonomous systems research.",                          sector:"Robotics"},
  "biotech":      {label:"Biotech",          desc:"Synthetic biology, computational genomics, AI-assisted drug discovery, and CRISPR tooling.",              sector:"Biotech"},
  "crypto":       {label:"Crypto & DeFi",    desc:"Zero-knowledge proofs, decentralized protocols, and blockchain infrastructure research.",                  sector:"Crypto & DeFi"},
  "devtools":     {label:"Developer Tools",  desc:"AI-powered developer tooling, evaluation frameworks, code generation, and LLM APIs.",                     sector:"Developer Tools"},
  "infrastructure":{label:"Infrastructure",  desc:"GPU clusters, distributed training, ML scheduling, and hyperscale compute systems.",                       sector:"Infrastructure"},
  "climate":      {label:"Climate & Energy", desc:"Carbon intelligence, climate modeling, clean energy systems, and sustainability platforms.",               sector:"Climate & Energy"},
};

const LaunchPage = ({ setPage, user, showToast }) => {
  const [filter,    setFilter]    = useState("All");
  const [sortBy,    setSortBy]    = useState("score");
  const [timeTab,   setTimeTab]   = useState("month");   // "today"|"week"|"month"
  const [showSubmit,setShowSubmit]= useState(false);
  const [submitForm,setSubmitForm]= useState({name:"",url:"",sector:"AI & Agents",desc:"",github:"",tier:"standard",arsEmail:user?.email||""});
  const SECTORS = ["All","AI & Agents","Robotics","Biotech","Crypto & DeFi","Developer Tools","Infrastructure","Climate & Energy"];
  const SORTS   = [["score","⬡ Ranked"],["votes","▲ Top"],["new","New"],["devViews","Developer Interest"],["investorRegs","Investor Interest"],["papers","Research Depth"]];
  const TIME_TABS = [["today","Today"],["week","This Week"],["month","This Month"]];

  const todayCount = SEED_LAUNCHES.filter(l=>l.launchedToday).length;

  // Time filtering (demo: "today" = launchedToday, "week" = first 4, "month" = all)
  const timeFiltered = timeTab==="today"
    ? SEED_LAUNCHES.filter(l=>l.launchedToday)
    : timeTab==="week" ? SEED_LAUNCHES.slice(0,5)
    : SEED_LAUNCHES;

  const filtered = (filter==="All" ? timeFiltered : timeFiltered.filter(l=>l.sector===filter))
    .sort((a,b)=>{
      if(sortBy==="score")       return calcLaunchScore(b)-calcLaunchScore(a);
      if(sortBy==="votes")       return b.votes-a.votes;
      if(sortBy==="devViews")    return b.devViews-a.devViews;
      if(sortBy==="investorRegs")return b.investorRegs-a.investorRegs;
      if(sortBy==="papers")      return b.papers.length-a.papers.length;
      if(sortBy==="new")         return b.founded.localeCompare(a.founded);
      return 0;
    });

  const submitLaunch = () => {
    if(!submitForm.name||!submitForm.url){showToast("Product name and URL are required.","error");return;}
    showToast(`${submitForm.name} launch submitted! We'll review within 48 hours.`,"success");
    setShowSubmit(false);
  };

  return (
    <div>
      <div className="page-wrap section">
        <SEOMeta
          title="AthenaX Launch — Research-Backed Products Across Frontier Technology"
          description="Discover research-backed products across AI, robotics, biotech, crypto, and infrastructure. Every founder is ARS-scored. Every product is grounded in indexed research."
        />
        <div className="path-badge">/root/launch</div>
        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:8}}>
          <div>
            <h1 style={{fontSize:48,marginBottom:4}}>AthenaX Launch</h1>
            <span className="status-badge" style={{marginBottom:0}}><div className="status-dot"/>{todayCount} Launched Today · {SEED_LAUNCHES.length} This Month</span>
          </div>
          <button className="btn btn-primary" style={{alignSelf:"flex-start"}} onClick={()=>{if(!user){showToast("Sign in to submit a launch.","error");return;}setShowSubmit(true);}}>
            + Submit Your Product
          </button>
        </div>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>Research-backed products launching across AI, robotics, biotech, crypto, developer tools, infrastructure, and climate. Every founder is ARS-scored. Every product is grounded in indexed research.</p>
        <hr className="divider"/>

        {/* Stats strip */}
        <div className="grid-4" style={{gap:14,marginBottom:28}}>
          {[
            {label:"Launches This Month",   value:SEED_LAUNCHES.length},
            {label:"Total Funding Raised",  value:"$18.4M"},
            {label:"Avg. Founder ARS",       value:"7.3"},
            {label:"Investor Intros Made",   value:"142"},
          ].map(s=>(
            <div key={s.label} className="stat-card">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value" style={{fontSize:20}}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Time tabs */}
        <div style={{display:"flex",gap:8,marginBottom:20,borderBottom:"2px solid #1C1C27",paddingBottom:10}}>
          {TIME_TABS.map(([k,l])=>(
            <button key={k}
              className={timeTab===k?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"}
              style={timeTab===k?{background:"#F5D94E"}:{}}
              onClick={()=>setTimeTab(k)}>
              {l} {k==="today"&&todayCount>0?`(${todayCount})`:""}
            </button>
          ))}
          <span style={{marginLeft:"auto",fontSize:12,color:"#6B6B7A",alignSelf:"center",fontFamily:"'Space Mono',monospace"}}>
            {filtered.length} product{filtered.length!==1?"s":""}
          </span>
        </div>


        {/* Sector filter bar */}
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10}}>
          {SECTORS.map(c=>(
            <button key={c}
              className={filter===c?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"}
              style={filter===c?{background:"#F5D94E"}:{}}
              onClick={()=>setFilter(c)}>{c}</button>
          ))}
        </div>

        {/* Sort bar */}
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:24,justifyContent:"flex-end"}}>
          {SORTS.map(([k,l])=>(
            <button key={k}
              className={sortBy===k?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"}
              style={sortBy===k?{background:"#F5D94E"}:{fontSize:12}}
              onClick={()=>setSortBy(k)}>{l}</button>
          ))}
        </div>

        {/* Launch listings */}
        {filtered.map(launch=>(
          <div key={launch.id} style={{borderBottom:"2px solid #D8D4CC",padding:"20px 0",marginBottom:4}}>
            <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>
              {/* Left: main info */}
              <div style={{flex:1,minWidth:260}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"}}>
                  <h3 style={{fontSize:21,marginBottom:0,cursor:"pointer"}} onClick={()=>setPage(`launch-detail:${launch.id}`)}>{launch.name}</h3>
                  <span className="topic-pill">{launch.sector}</span>
                  <span className="ftag" style={{background:"#EAF0F6",fontSize:10}}>{launch.qualityBadge}</span>
                  {launch.launchedToday && <span className="ftag" style={{background:"#D4EDDA",fontSize:10,fontWeight:700}}>✦ Today</span>}
                </div>
                <p style={{fontSize:13,color:"#1C1C27",lineHeight:1.6,marginBottom:10}}>{launch.desc}</p>

                {/* Founders */}
                <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:10,flexWrap:"wrap"}}>
                  {launch.founders.map(f=>(
                    <span key={f.name} style={{fontSize:12,color:"#6B6B7A",display:"flex",alignItems:"center",gap:4}}>
                      <span style={{fontWeight:700,color:"#E8323C",fontFamily:"'Space Mono',monospace"}}>ARS {f.ars}</span>
                      {f.name.split(" ").slice(-1)[0]}
                    </span>
                  ))}
                  <span style={{fontSize:12,color:"#6B6B7A"}}>·</span>
                  <span style={{fontSize:12,color:"#6B6B7A"}}>{launch.category}</span>
                </div>

                {/* Primary signals only — secondary signals live in Launch Detail */}
                <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",marginTop:6}}>
                  <span style={{fontFamily:"'Space Mono',monospace",fontSize:12,fontWeight:700,color:"#E8323C"}}>▲ {launch.votes.toLocaleString()}</span>
                  <span style={{fontSize:12,color:"#6B6B7A"}}>💬 {launch.comments.length}</span>
                  <span style={{fontSize:12,color:"#6B6B7A"}}>★ {Math.max(bookmarkSvc.count(launch.id),Math.floor(launch.votes*0.08))}</span>
                  <span className="ftag" style={{background:"#EAF0F6",fontSize:10}}>{launch.qualityBadge}</span>
                </div>
              </div>

              {/* Right: lean CTAs */}
              <div style={{flexShrink:0,display:"flex",flexDirection:"column",gap:6,justifyContent:"flex-start",minWidth:120}}>
                <span className="ftag" style={{background:launch.stage==="Seed"?"#D4EDDA":"#EAF0F6",textAlign:"center",fontSize:11}}>{launch.stage} · {launch.funding}</span>
                <button className="btn btn-primary btn-sm" style={{justifyContent:"center"}} onClick={()=>setPage(`launch-detail:${launch.id}`)}>View →</button>
                <BookmarkButton user={user} launch={launch} showToast={showToast} size="sm"/>
              </div>
            </div>
          </div>
        ))}

        {/* Promo tiers */}
        <WindowCard label="LAUNCH_TIERS.SYS" style={{marginTop:28}}>
          <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:16}}>LAUNCH PROMOTION TIERS</div>
          <div className="grid-4" style={{gap:14,marginBottom:20}}>
            {[
              {tier:"Standard",  price:"Free",    highlight:false, perks:["Public listing","ARS badge","Archive indexing","Research lineage display"]},
              {tier:"Verified",  price:"$2,000",  highlight:false, perks:["Everything in Standard","Featured 48 hours","Researcher network blast","Slug: /launch/your-product"]},
              {tier:"Premier",   price:"$7,500",  highlight:true,  perks:["Everything in Verified","Investor intro email blast","Terminal featured slot","Cohort alumni spotlight"]},
              {tier:"Homepage",  price:"$15,000", highlight:false, perks:["Everything in Premier","Homepage placement 7 days","Newsletter promotion","Weekly Digest feature"]},
            ].map(t=>(
              <div key={t.tier} style={{padding:"16px",border:"2px solid #1C1C27",borderRadius:10,background:t.highlight?"#F9F5DC":"#fff",boxShadow:t.highlight?"3px 3px 0 #1C1C27":"none"}}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:4}}>{t.tier.toUpperCase()}</div>
                <div style={{fontSize:22,fontWeight:700,color:t.highlight?"#E8323C":"#1C1C27",marginBottom:12}}>{t.price}</div>
                {t.perks.map(p=><div key={p} style={{display:"flex",gap:6,alignItems:"flex-start",marginBottom:5,fontSize:12}}><span style={{color:"#4CAF50",fontWeight:700,flexShrink:0}}>✓</span>{p}</div>)}
              </div>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"flex-end"}}>
            <button className="btn btn-primary" onClick={()=>{if(!user){showToast("Sign in to submit a launch.","error");return;}setShowSubmit(true);}}>
              Submit Your Launch →
            </button>
          </div>
        </WindowCard>

        {/* Submit Launch modal */}
        {showSubmit && (
          <Modal title="SUBMIT_LAUNCH.SYS" onClose={()=>setShowSubmit(false)}>
            <div className="inp-group"><label className="inp-label">Product Name</label><input className="inp" value={submitForm.name} onChange={e=>setSubmitForm(f=>({...f,name:e.target.value}))} placeholder="e.g. AxonOS"/></div>
            <div className="inp-group"><label className="inp-label">Product URL / Demo</label><input className="inp" value={submitForm.url} onChange={e=>setSubmitForm(f=>({...f,url:e.target.value}))} placeholder="https://yourproduct.com"/></div>
            <div className="inp-group"><label className="inp-label">GitHub Repository</label><input className="inp" value={submitForm.github} onChange={e=>setSubmitForm(f=>({...f,github:e.target.value}))} placeholder="github.com/you/repo"/></div>
            <div className="inp-group"><label className="inp-label">Sector</label>
              <select className="inp" value={submitForm.sector} onChange={e=>setSubmitForm(f=>({...f,sector:e.target.value}))}>
                {["AI & Agents","Robotics","Biotech","Crypto & DeFi","Developer Tools","Infrastructure","Climate & Energy"].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="inp-group"><label className="inp-label">One-line Description</label><input className="inp" value={submitForm.desc} onChange={e=>setSubmitForm(f=>({...f,desc:e.target.value}))} placeholder="What does your product do?"/></div>
            <div className="inp-group"><label className="inp-label">Launch Tier</label>
              <select className="inp" value={submitForm.tier} onChange={e=>setSubmitForm(f=>({...f,tier:e.target.value}))}>
                <option value="standard">Standard — Free</option>
                <option value="verified">Verified — $2,000 (featured 48h)</option>
                <option value="premier">Premier — $7,500 (investor blast)</option>
                <option value="homepage">Homepage — $15,000 (7-day placement)</option>
              </select>
            </div>
            <div style={{fontSize:12,color:"#6B6B7A",marginBottom:14}}>Quality requirement: ARS-scored founder, indexed research paper, or cohort graduate.</div>
            <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={submitLaunch}>Submit Launch →</button>
          </Modal>
        )}
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// TERMINAL PAGE
// ═══════════════════════════════════════════════════════════
const TerminalPage = ({ setPage, user, showToast, initialQuery="" }) => {
  const [query,       setQuery]       = useState(initialQuery);
  const [results,     setResults]     = useState(null);
  const [activeProto, setActiveProto] = useState("Anthropic");
  const [cmdInput,    setCmdInput]    = useState("");
  const [cmdLog,      setCmdLog]      = useState([
    "> AthenaX Intelligence Terminal v3.0 — Frontier Research & Product Discovery",
    "> Type 'help' for available commands.",
  ]);
  const [tab, setTab] = useState(initialQuery ? "search" : "search");

  // ── auto-run initialQuery on mount ─────────────────────
  useEffect(()=>{ if(initialQuery) runSearch(initialQuery); },[]);

  // ── search ──────────────────────────────────────────────
  const runSearch = (raw) => {
    const q = (raw||query).trim().toLowerCase();
    if (!q) return;
    let hits = [];
    if (q.startsWith("topic:")) {
      const t = q.replace("topic:","").trim();
      hits = SEED_PAPERS.filter(p=>p.topic.toLowerCase().includes(t)).map(p=>({kind:"paper",item:p}));
    } else if (q.startsWith("lab:")) {
      const l = q.replace("lab:","").trim();
      hits = SEED_LABS.filter(x=>x.name.toLowerCase().includes(l)).map(x=>({kind:"lab",item:x}));
    } else if (q.startsWith("researcher:")) {
      const r = q.replace("researcher:","").trim();
      hits = SEED_RESEARCHERS.filter(x=>x.name.toLowerCase().includes(r)).map(x=>({kind:"researcher",item:x}));
    } else {
      const pHits = SEED_PAPERS.filter(p=>p.title.toLowerCase().includes(q)||p.topic.toLowerCase().includes(q)||p.authors.join(" ").toLowerCase().includes(q)).map(p=>({kind:"paper",item:p}));
      const lHits = SEED_LABS.filter(x=>x.name.toLowerCase().includes(q)||x.tags.join(" ").toLowerCase().includes(q)).map(x=>({kind:"lab",item:x}));
      const rHits = SEED_RESEARCHERS.filter(x=>x.name.toLowerCase().includes(q)).map(x=>({kind:"researcher",item:x}));
      hits = [...pHits,...lHits,...rHits];
    }
    setResults(hits);
  };

  // ── terminal cmd ────────────────────────────────────────
  const runCmd = (raw) => {
    const c = raw.trim().toLowerCase();
    if (!c) return;
    const log = lines => setCmdLog(p=>[...p.slice(-40),...lines]);
    if (c==="help") {
      log(["> Commands:","  search <query>    — full-text search","  topic <name>      — filter by topic","  lab <name>        — filter by lab","  researcher <name> — find researcher","  top papers        — highest cited","  top topics        — most covered","  top researchers   — highest ARS","  clear             — clear log"]);
    } else if (c==="clear") {
      setCmdLog(["> Terminal cleared."]);
    } else if (c==="top papers") {
      const top=[...SEED_PAPERS].sort((a,b)=>b.citations-a.citations).slice(0,3);
      log(["> Top 3 papers by citations:",...top.map(p=>`  [${p.citations} cites] ${p.title.slice(0,50)}`)]);
      setResults(top.map(p=>({kind:"paper",item:p}))); setTab("search");
    } else if (c==="top topics") {
      const tm={}; SEED_PAPERS.forEach(p=>{tm[p.topic]=(tm[p.topic]||0)+1;});
      const top=Object.entries(tm).sort((a,b)=>b[1]-a[1]).slice(0,5);
      log(["> Top topics by paper count:",...top.map(([t,n])=>`  ${t}: ${n} papers`)]);
    } else if (c==="top researchers") {
      const top=[...SEED_RESEARCHERS].sort((a,b)=>calcARS(b)-calcARS(a)).slice(0,3);
      log(["> Top 3 researchers by ARS:",...top.map(r=>`  ARS ${calcARS(r).toFixed(1)} — ${r.name}`)]);
      setResults(top.map(r=>({kind:"researcher",item:r}))); setTab("search");
    } else if (c.startsWith("topic ")) {
      const t=c.slice(6).trim();
      const hits=SEED_PAPERS.filter(p=>p.topic.toLowerCase().includes(t));
      log([`> ${hits.length} paper(s) on "${t}".`,...hits.map(p=>`  ${p.title.slice(0,50)}`)]);
      setResults(hits.map(p=>({kind:"paper",item:p}))); setTab("search");
    } else if (c.startsWith("lab ")) {
      const l=c.slice(4).trim();
      const hits=SEED_LABS.filter(x=>x.name.toLowerCase().includes(l));
      log([`> ${hits.length} lab(s) matching "${l}".`,...hits.map(x=>`  ${x.name} — ${x.focus}`)]);
      setResults(hits.map(x=>({kind:"lab",item:x}))); setTab("search");
    } else if (c.startsWith("researcher ")) {
      const r=c.slice(11).trim();
      const hits=SEED_RESEARCHERS.filter(x=>x.name.toLowerCase().includes(r));
      log([`> ${hits.length} researcher(s) matching "${r}".`,...hits.map(x=>`  ARS ${calcARS(x).toFixed(1)} — ${x.name}, ${x.university}`)]);
      setResults(hits.map(x=>({kind:"researcher",item:x}))); setTab("search");
    } else if (c.startsWith("search ")) {
      const sq=c.slice(7).trim(); setQuery(sq); runSearch(sq); setTab("search");
      log([`> Searching for "${sq}"…`]);
    } else {
      log([`> Unknown command: "${c}". Type 'help'.`]);
    }
  };

  // ── trending data ────────────────────────────────────────
  const topPapers      = [...SEED_PAPERS].sort((a,b)=>b.citations-a.citations).slice(0,4);
  const topResearchers = [...SEED_RESEARCHERS].sort((a,b)=>calcARS(b)-calcARS(a)).slice(0,4);
  const topicCounts    = {};
  SEED_PAPERS.forEach(p=>{topicCounts[p.topic]=(topicCounts[p.topic]||0)+1;});
  const topTopics      = Object.entries(topicCounts).sort((a,b)=>b[1]-a[1]);

  // ── protocol intelligence ────────────────────────────────
  const PROTOCOLS = ["Anthropic","Boston Dynamics","Recursion Pharma","Together AI","ARCH Ventures","CoreWeave"];
  const protoData  = {
    "Anthropic":        { papers: SEED_PAPERS.filter(p=>p.topic==="AI Alignment"||p.lab==="Anthropic Alignment Science"), labs: ["Anthropic Alignment Science","Stanford HAI"], researchers: ["Jared Kaplan","Chris Olah"] },
    "Boston Dynamics":  { papers: SEED_PAPERS.filter(p=>p.topic==="Robotics"), labs: ["CMU Robotics Institute","MIT CSAIL"], researchers: ["Dr. Wei Chen","Anya Petrov"] },
    "Recursion Pharma": { papers: SEED_PAPERS.filter(p=>p.topic==="Synthetic Biology"), labs: ["Broad Institute"], researchers: ["Dr. Layla Ibrahim","Dr. Tomas Novak"] },
    "Together AI":      { papers: SEED_PAPERS.filter(p=>p.topic==="Foundation Models"||p.topic==="Model Evaluation"), labs: ["EleutherAI","Stanford HAI"], researchers: ["Stella Biderman","Percy Liang"] },
    "ARCH Ventures":    { papers: SEED_PAPERS.filter(p=>p.topic==="Synthetic Biology"||p.topic==="Developer Tools"), labs: ["Broad Institute","MIT CSAIL"], researchers: ["Dr. Layla Ibrahim","Dr. Mei Lin"] },
    "CoreWeave":        { papers: SEED_PAPERS.filter(p=>p.topic==="Robotics"||p.topic==="Foundation Models"), labs: ["CMU Robotics Institute","MIT CSAIL"], researchers: ["Dr. Wei Chen","Dr. Mei Lin"] },
  };
  const proto = protoData[activeProto] || {papers:[],labs:[],researchers:[]};

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/terminal</div>
        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:8}}>
          <h1 style={{fontSize:48,marginBottom:0}}>Research Terminal</h1>
          <span className="status-badge" style={{marginBottom:0}}><div className="status-dot"/>Live Data Feed</span>
        </div>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>Query the AthenaX research graph. Company intelligence, ARS scores, trending topics across AI, robotics, biotech, and developer infrastructure.</p>
        <hr className="divider"/>

        {/* ── Onboarding guide ── */}
        <WindowCard label="TERMINAL_GUIDE.SYS" bodyClass="window-body window-body-blue" style={{marginBottom:28}}>
          <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:24,flexWrap:"wrap"}}>
            <div>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:10}}>QUICK START — CLICK ANY EXAMPLE TO RUN</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {[
                  {label:"topic: zk proofs",    q:"topic: zk proofs"},
                  {label:"researcher: Demis",    q:"researcher: Demis"},
                  {label:"lab: MIT",             q:"lab: MIT"},
                  {label:"top papers",           q:"top papers"},
                  {label:"top researchers",      q:"top researchers"},
                ].map(ex=>(
                  <button key={ex.label} className="ftag" style={{cursor:"pointer",fontFamily:"'Space Mono',monospace",fontSize:11,border:"1.5px solid #1C1C27"}}
                    onClick={()=>{
                      setTab("search");
                      if(ex.q==="top papers"){ setResults(topPapers.map(p=>({kind:"paper",item:p}))); setQuery("top papers"); return; }
                      if(ex.q==="top researchers"){ setResults(topResearchers.map(r=>({kind:"researcher",item:r}))); setQuery("top researchers"); return; }
                      setQuery(ex.q); runSearch(ex.q);
                    }}>
                    &gt; {ex.label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:"#6B6B7A",lineHeight:1.8,flexShrink:0}}>
              <div>topic: &lt;name&gt;      — filter papers</div>
              <div>lab: &lt;name&gt;        — find a lab</div>
              <div>researcher: &lt;name&gt; — find researcher</div>
              <div>top papers / top researchers</div>
            </div>
          </div>
        </WindowCard>

        {/* ── Tab bar ── */}
        <div style={{display:"flex",gap:8,marginBottom:32,flexWrap:"wrap"}}>
          {[["search","Search"],["trending","Trending"],["protocols","Protocol Intel"],["graph","Graph Explorer"],["access","Terminal Access"]].map(([id,label])=>(
            <button key={id}
              className={tab===id?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"}
              style={tab===id?{background:"#F5D94E"}:{}}
              onClick={()=>setTab(id)}>{label}</button>
          ))}
        </div>

        {/* ══════════════ SEARCH TAB ══════════════ */}
        {tab==="search" && (
          <div>
            {/* Search bar */}
            <WindowCard label=">_ QUERY.SYS" style={{marginBottom:22}}>
              <div style={{display:"flex",gap:10}}>
                <input
                  className="inp"
                  style={{flex:1,fontFamily:"'Space Mono',monospace",fontSize:13}}
                  value={query}
                  onChange={e=>setQuery(e.target.value)}
                  placeholder="topic: zk proofs  |  lab: MIT  |  researcher: Demis  |  or free text…"
                  onKeyDown={e=>{if(e.key==="Enter")runSearch();}}
                />
                <button className="btn btn-primary" onClick={()=>runSearch()}>Search →</button>
              </div>
              <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"}}>
                {["topic: ZK Proofs","topic: DAO Governance","lab: MIT","researcher: Demis","top papers"].map(s=>(
                  <button key={s} className="ftag" style={{cursor:"pointer",border:"1.5px solid #1C1C27"}} onClick={()=>{if(s==="top papers"){setResults(topPapers.map(p=>({kind:"paper",item:p})));return;}setQuery(s);runSearch(s);}}>{s}</button>
                ))}
              </div>
            </WindowCard>

            {/* Results */}
            {results===null && (
              <WindowCard label="AWAITING_QUERY.SYS" bodyClass="window-body window-body-blue">
                <p style={{color:"#6B6B7A",fontSize:14,fontFamily:"'Space Mono',monospace"}}>Enter a query above or use the quick filters to explore the research graph.</p>
              </WindowCard>
            )}
            {results!==null && results.length===0 && (
              <WindowCard label="NO_RESULTS.SYS">
                <p style={{color:"#6B6B7A",fontSize:14}}>No results matched your query. Try broader terms or a different prefix.</p>
              </WindowCard>
            )}
            {results!==null && results.length>0 && (
              <div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:12}}>{results.length} RESULT{results.length!==1?"S":""}</div>
                {results.map((r,i)=>{
                  if (r.kind==="paper") return (
                    <div key={i} className="archive-row" onClick={()=>setPage(`paper:${r.item.id}`)}>
                      <MediaIcon type="Essay"/>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}><span className="topic-pill" style={{fontSize:10,padding:"2px 8px"}}>PAPER</span></div>
                        <div className="archive-title">{r.item.title}</div>
                        <div className="archive-meta">{r.item.year} // {r.item.topic} // {r.item.authors[0]}</div>
                      </div>
                      <div style={{display:"flex",gap:16,alignItems:"center",flexShrink:0}}>
                        <div style={{textAlign:"right"}}><div style={{fontFamily:"'Space Mono',monospace",fontSize:12,fontWeight:700,color:"#E8323C"}}>{r.item.citations}</div><div style={{fontSize:10,color:"#6B6B7A"}}>cites</div></div>
                        <div style={{textAlign:"right"}}><div style={{fontFamily:"'Space Mono',monospace",fontSize:12,fontWeight:700}}>{r.item.reviewScore}</div><div style={{fontSize:10,color:"#6B6B7A"}}>score</div></div>
                      </div>
                    </div>
                  );
                  if (r.kind==="lab") return (
                    <div key={i} className="archive-row">
                      <div className="archive-icon" style={{background:"#EAF0F6"}}><IconLabsSmall/></div>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}><span className="topic-pill" style={{fontSize:10,padding:"2px 8px",background:"#EAF0F6"}}>LAB</span></div>
                        <div className="archive-title">{r.item.name}</div>
                        <div className="archive-meta">{r.item.focus}</div>
                      </div>
                      <span className="ftag" style={{background:r.item.active?"#D4EDDA":"#F5DDE0"}}>{r.item.active?"Active":"Inactive"}</span>
                    </div>
                  );
                  if (r.kind==="researcher") return (
                    <div key={i} className="archive-row">
                      <div className="lb-avatar">{r.item.name.charAt(0)}</div>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}><span className="topic-pill" style={{fontSize:10,padding:"2px 8px",background:"#F9F5DC"}}>RESEARCHER</span></div>
                        <div className="archive-title">{r.item.name}</div>
                        <div className="archive-meta">{r.item.university} // {r.item.lab}</div>
                      </div>
                      <div style={{fontFamily:"'Space Mono',monospace",fontSize:13,fontWeight:700,color:"#E8323C"}}>ARS {calcARS(r.item).toFixed(1)}</div>
                    </div>
                  );
                  return null;
                })}
              </div>
            )}
          </div>
        )}

        {/* ══════════════ TRENDING TAB ══════════════ */}
        {tab==="trending" && (
          <div className="grid-2" style={{gap:22}}>
            <div>
              <WindowCard label="TOP_PAPERS.SYS" style={{marginBottom:22}}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>HIGHEST CITED — ALL TIME</div>
                {topPapers.map((p,i)=>(
                  <div key={p.id} className="lb-row" style={{cursor:"pointer"}} onClick={()=>setPage(`paper:${p.id}`)}>
                    <div className="lb-rank">{i+1}</div>
                    <div style={{flex:1}}><div className="lb-name" style={{fontSize:13}}>{p.title.slice(0,44)}…</div><div className="lb-meta">{p.topic}</div></div>
                    <div style={{textAlign:"right",flexShrink:0}}>
                      <div style={{fontFamily:"'Space Mono',monospace",fontSize:12,fontWeight:700,color:"#E8323C"}}>{p.citations}</div>
                      <div style={{fontSize:10,color:"#6B6B7A"}}>cites</div>
                    </div>
                  </div>
                ))}
              </WindowCard>
              <WindowCard label="TOP_RESEARCHERS.SYS">
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>HIGHEST ARS SCORE — CLICK TO EXPLORE</div>
                {topResearchers.map((r,i)=>(
                  <div key={r.id} className="lb-row" style={{cursor:"pointer"}}
                    onClick={()=>{ const q=`researcher: ${r.name.split(" ").pop()}`; setQuery(q); runSearch(q); setTab("search"); }}>
                    <div className={`lb-rank${i===0?" gold":""}`}>{i+1}</div>
                    <div className="lb-avatar">{r.name.charAt(0)}</div>
                    <div style={{flex:1}}><div className="lb-name">{r.name}</div><div className="lb-meta">{r.university}</div></div>
                    <div className="lb-ars">{calcARS(r).toFixed(1)}</div>
                  </div>
                ))}
              </WindowCard>
            </div>
            <div>
              <WindowCard label="TOPIC_VELOCITY.SYS" style={{marginBottom:22}} bodyClass="window-body window-body-blue">
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>PAPERS PER TOPIC</div>
                {topTopics.map(([topic,count])=>(
                  <div key={topic} style={{marginBottom:14}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                      <span style={{fontSize:13,fontWeight:600}}>{topic}</span>
                      <span style={{fontFamily:"'Space Mono',monospace",fontSize:12,color:"#E8323C",fontWeight:700}}>{count}</span>
                    </div>
                    <div className="ars-bar-bg"><div className="ars-bar-fill" style={{width:`${(count/SEED_PAPERS.length)*100}%`}}/></div>
                  </div>
                ))}
              </WindowCard>
              <WindowCard label="TOPICS_INDEX.SYS" bodyClass="window-body window-body-yellow" style={{marginBottom:22}}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:12}}>CLICK A TOPIC TO EXPLORE</div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {topTopics.map(([topic])=>(
                    <button key={topic} className="topic-pill" style={{cursor:"pointer",border:"none",fontFamily:"'Space Grotesk',sans-serif"}}
                      onClick={()=>{ const q=`topic: ${topic}`; setQuery(q); runSearch(q); setTab("search"); }}>
                      {topic}
                    </button>
                  ))}
                </div>
              </WindowCard>
              <WindowCard label="NETWORK_STATS.SYS" bodyClass="window-body window-body-yellow">
                <div className="grid-2" style={{gap:12}}>
                  {[
                    {label:"Indexed Papers",value:SEED_PAPERS.length},
                    {label:"Active Researchers",value:SEED_RESEARCHERS.length},
                    {label:"Partner Labs",value:SEED_LABS.filter(l=>l.active).length},
                    {label:"Avg. ARS",value:(SEED_RESEARCHERS.reduce((a,r)=>a+calcARS(r),0)/SEED_RESEARCHERS.length).toFixed(1)},
                  ].map(s=>(
                    <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:22}}>{s.value}</div></div>
                  ))}
                </div>
              </WindowCard>
            </div>
          </div>
        )}

        {/* ══════════════ PROTOCOLS TAB ══════════════ */}
        {tab==="protocols" && (
          <div>
            <div style={{display:"flex",gap:8,marginBottom:24,flexWrap:"wrap"}}>
              {PROTOCOLS.map(p=>(
                <button key={p}
                  className={activeProto===p?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"}
                  style={activeProto===p?{background:"#F5D94E"}:{}}
                  onClick={()=>setActiveProto(p)}>{p}</button>
              ))}
            </div>
            <div className="grid-2" style={{gap:22}}>
              <div>
                <WindowCard label={`PAPERS: ${activeProto.toUpperCase()}`} style={{marginBottom:22}}>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>RELEVANT RESEARCH</div>
                  {proto.papers.length===0
                    ? <p style={{color:"#6B6B7A",fontSize:13}}>No indexed papers yet for this protocol.</p>
                    : proto.papers.slice(0,3).map(p=>(
                      <div key={p.id} className="archive-row" style={{marginBottom:8}} onClick={()=>setPage(`paper:${p.id}`)}>
                        <MediaIcon type="Essay"/>
                        <div style={{flex:1}}><div className="archive-title" style={{fontSize:13}}>{p.title.slice(0,48)}…</div><div className="archive-meta">{p.topic} // {p.citations} cites</div></div>
                      </div>
                    ))
                  }
                </WindowCard>
                <WindowCard label={`RESEARCHERS: ${activeProto.toUpperCase()}`}>
                  {proto.researchers.map(name=>{
                    const r=SEED_RESEARCHERS.find(x=>x.name===name);
                    if(!r) return null;
                    return (
                      <div key={name} className="lb-row">
                        <div className="lb-avatar">{name.charAt(0)}</div>
                        <div style={{flex:1}}><div className="lb-name">{name}</div><div className="lb-meta">{r.university}</div></div>
                        <div className="lb-ars">{calcARS(r).toFixed(1)}</div>
                      </div>
                    );
                  })}
                </WindowCard>
              </div>
              <div>
                <WindowCard label={`LABS: ${activeProto.toUpperCase()}`} bodyClass="window-body window-body-blue" style={{marginBottom:22}}>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>RESEARCH INFRASTRUCTURE</div>
                  {proto.labs.map(name=>{
                    const l=SEED_LABS.find(x=>x.name===name);
                    if(!l) return null;
                    return (
                      <div key={name} className="archive-row" style={{marginBottom:8}}>
                        <div className="archive-icon" style={{background:"#fff"}}><IconLabsSmall/></div>
                        <div style={{flex:1}}><div className="archive-title" style={{fontSize:13}}>{name}</div><div className="archive-meta">{l.focus}</div></div>
                        <span className="ftag" style={{background:l.active?"#D4EDDA":"#F5DDE0",flexShrink:0}}>{l.active?"Active":"Inactive"}</span>
                      </div>
                    );
                  })}
                </WindowCard>
                <WindowCard label="SPONSOR_INTEL.SYS" bodyClass="window-body window-body-yellow">
                  {SEED_SPONSORS.filter(s=>s.name.toLowerCase().includes(activeProto.toLowerCase().replace(" ai","").replace("deepmind","google"))).map(s=>(
                    <div key={s.name}>
                      <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>{s.name}</div>
                      <div style={{fontSize:13,color:"#6B6B7A",marginBottom:8}}>{s.category} · {s.programs} programs · {s.amount}</div>
                      <p style={{fontSize:13,color:"#6B6B7A",lineHeight:1.6}}>{s.why}</p>
                    </div>
                  ))}
                  {!SEED_SPONSORS.some(s=>s.name.toLowerCase().includes(activeProto.toLowerCase())||activeProto==="Anthropic"&&s.name==="Anthropic") && (
                    <p style={{color:"#6B6B7A",fontSize:13}}>No sponsor data indexed for {activeProto} yet.</p>
                  )}
                </WindowCard>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════ GRAPH TAB ══════════════ */}
        {tab==="graph" && (
          <div>
            <WindowCard label="GRAPH_EXPLORER.SYS" bodyClass="window-body window-body-blue" style={{marginBottom:22}}>
              <h3 style={{fontSize:22,marginBottom:10}}>Research Graph Explorer</h3>
              <p style={{fontSize:15,color:"#6B6B7A",lineHeight:1.6,marginBottom:16}}>
                The AthenaX knowledge graph maps the full relationship network of Web3 research.
              </p>
              <div className="grid-2" style={{gap:16,marginBottom:20}}>
                <div style={{padding:"12px 14px",background:"#fff",border:"1.5px solid #1C1C27",borderRadius:8}}>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:8}}>NODES</div>
                  {[{c:"#E8323C",label:"Papers — indexed research"},
                    {c:"#F5D94E",label:"Researchers — ARS-scored"},
                    {c:"#1C1C27",label:"Labs — partner institutions"},
                    {c:"#EAF0F6",label:"Topics — research areas"},
                  ].map(n=>(
                    <div key={n.label} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6,fontSize:13}}>
                      <div style={{width:12,height:12,borderRadius:"50%",background:n.c,border:"1.5px solid #1C1C27",flexShrink:0}}/>
                      {n.label}
                    </div>
                  ))}
                </div>
                <div style={{padding:"12px 14px",background:"#fff",border:"1.5px solid #1C1C27",borderRadius:8}}>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:8}}>EDGES</div>
                  {[{label:"authored — paper ↔ lab"},
                    {label:"covers — paper ↔ topic"},
                    {label:"member_of — researcher ↔ lab"},
                  ].map(e=>(
                    <div key={e.label} style={{fontSize:13,color:"#1C1C27",marginBottom:6}}>{e.label}</div>
                  ))}
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.05em",color:"#6B6B7A",marginTop:10}}>Drag · Scroll to zoom · Click to inspect</div>
                </div>
              </div>
              <div style={{marginBottom:16}}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:8}}>TRY THESE COMMANDS IN THE GRAPH TERMINAL</div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  {["topic zk","researcher Demis","top topics","reset"].map(cmd=>(
                    <button key={cmd} className="ftag" style={{cursor:"pointer",fontFamily:"'Space Mono',monospace",fontSize:11,border:"1.5px solid #1C1C27"}}
                      onClick={()=>{ runCmd(cmd); }}>
                      &gt; {cmd}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                <button className="btn btn-primary" onClick={()=>setPage("research-graph")}>Open Full Graph →</button>
                <button className="btn btn-outline" onClick={()=>setPage("archive")}>Browse Archive</button>
              </div>
            </WindowCard>
            <div className="grid-3" style={{gap:20}}>
              {[
                {label:"Total Nodes",value:SEED_PAPERS.length+SEED_RESEARCHERS.length+SEED_LABS.length+Object.keys(topicCounts).length,sub:"papers + researchers + labs + topics"},
                {label:"Total Edges",value:SEED_PAPERS.length*2,sub:"authored + covers relationships"},
                {label:"Topics Mapped",value:Object.keys(topicCounts).length,sub:"unique research areas"},
              ].map(s=>(
                <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div><div className="stat-sub">{s.sub}</div></div>
              ))}
            </div>
            <div style={{marginTop:22}}>
              <WindowCard label=">_ GRAPH_TERMINAL" bodyClass="window-body window-body-yellow">
                <p style={{fontSize:13,color:"#6B6B7A",marginBottom:12}}>
                  Run queries from the terminal below — results will highlight the corresponding nodes when you open the full graph.
                </p>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,minHeight:80,maxHeight:120,overflowY:"auto",marginBottom:12,padding:"10px 12px",background:"#F2EFE9",borderRadius:8,border:"1.5px solid #1C1C27"}}>
                  {cmdLog.slice(-6).map((l,i)=>(
                    <div key={i} style={{color:l.startsWith(">")?"#1C1C27":"#6B6B7A",lineHeight:1.7}}>{l}</div>
                  ))}
                </div>
                <div style={{display:"flex",gap:8}}>
                  <input className="inp" style={{fontFamily:"'Space Mono',monospace",fontSize:12,padding:"8px 12px",flex:1}} value={cmdInput} onChange={e=>setCmdInput(e.target.value)} placeholder="top papers" onKeyDown={e=>{if(e.key==="Enter"){runCmd(cmdInput);setCmdInput("");}}}/>
                  <button className="btn btn-ghost btn-sm" onClick={()=>{runCmd(cmdInput);setCmdInput("");}}>Run</button>
                </div>
              </WindowCard>
            </div>
          </div>
        )}

        {/* ══════════════ ACCESS TAB ══════════════ */}
        {tab==="access" && (
          <div>
            <div className="grid-3" style={{gap:22,marginBottom:22}}>
              {[
                {plan:"Individual",price:"$500",period:"/month per seat",features:["Full paper search","Researcher ARS scores","Protocol intelligence","Citation & download data","Weekly digest access"],highlight:false},
                {plan:"Team",price:"$3,500",period:"/month unlimited seats",features:["Everything in Individual","Team workspace","Saved searches & alerts","Custom protocol watchlists","Priority support","API access (beta)"],highlight:true},
                {plan:"Enterprise",price:"Custom",period:"pricing",features:["Everything in Team","Custom data exports","Direct researcher introductions","White-label reports","SLA & dedicated support","Governance analytics"],highlight:false},
              ].map(t=>(
                <WindowCard key={t.plan} label={`PLAN: ${t.plan.toUpperCase()}`} bodyClass={t.highlight?"window-body window-body-yellow":"window-body"}>
                  <div style={{marginBottom:16}}>
                    <div style={{fontSize:32,fontWeight:700,color:t.highlight?"#E8323C":"#1C1C27"}}>{t.price}</div>
                    <div style={{fontSize:13,color:"#6B6B7A",fontFamily:"'Space Mono',monospace"}}>{t.period}</div>
                  </div>
                  <hr className="divider-sm"/>
                  {t.features.map(f=>(
                    <div key={f} style={{display:"flex",gap:8,alignItems:"flex-start",marginBottom:8,fontSize:13}}>
                      <span style={{color:"#4CAF50",fontWeight:700,flexShrink:0}}>✓</span>
                      <span>{f}</span>
                    </div>
                  ))}
                  <hr className="divider-sm"/>
                  <button className={t.highlight?"btn btn-primary btn-sm":"btn btn-outline btn-sm"} style={{width:"100%",justifyContent:"center"}} onClick={()=>{if(!user){showToast("Sign in to subscribe.","error");return;}showToast(`${t.plan} plan inquiry submitted!`,"success");}}>
                    {t.price==="Custom"?"Get in Touch →":"Subscribe →"}
                  </button>
                </WindowCard>
              ))}
            </div>
            <WindowCard label="SUBSCRIBERS.SYS" bodyClass="window-body window-body-blue">
              <h3 style={{fontSize:20,marginBottom:12}}>Who Uses the Terminal</h3>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {["Paradigm","Electric Capital","Variant Fund","Delphi Digital","Multicoin","a16z crypto","Protocol treasury teams","Independent researchers"].map(s=>(
                  <span key={s} className="ftag">{s}</span>
                ))}
              </div>
            </WindowCard>
          </div>
        )}

        {/* ══════════════ PERSISTENT CMD STRIP ══════════════ */}
        {tab!=="graph" && (
          <div style={{marginTop:32}}>
            <WindowCard label=">_ TERMINAL_CMD">
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,minHeight:60,maxHeight:100,overflowY:"auto",marginBottom:10}}>
                {cmdLog.slice(-4).map((l,i)=>(
                  <div key={i} style={{color:l.startsWith(">")?"#1C1C27":"#6B6B7A",lineHeight:1.7}}>{l}</div>
                ))}
              </div>
              <div style={{display:"flex",gap:8}}>
                <input className="inp" style={{fontFamily:"'Space Mono',monospace",fontSize:12,padding:"8px 12px",flex:1}} value={cmdInput} onChange={e=>setCmdInput(e.target.value)} placeholder="help | top papers | topic: AI Alignment | researcher: Demis…" onKeyDown={e=>{if(e.key==="Enter"){runCmd(cmdInput);setCmdInput("");if(["top papers","top researchers"].includes(cmdInput.toLowerCase())||cmdInput.toLowerCase().startsWith("topic ")||cmdInput.toLowerCase().startsWith("researcher ")||cmdInput.toLowerCase().startsWith("search "))setTab("search");}}}/>
                <button className="btn btn-ghost btn-sm" onClick={()=>{runCmd(cmdInput);setCmdInput("");}}>Run</button>
              </div>
            </WindowCard>
          </div>
        )}
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// BUSINESS MODEL PAGE
// ═══════════════════════════════════════════════════════════
const BusinessModelPage = ({ setPage }) => (
  <div>
    <div className="page-wrap section">
      <div className="path-badge">/root/business-model</div>
      <h1 style={{fontSize:48,marginBottom:8}}>Business Model</h1>
      <p style={{fontSize:17,color:"#6B6B7A"}}>How AthenaX sustains itself and the network it powers.</p>
      <hr className="divider"/>
      <div className="grid-2" style={{gap:22,marginBottom:44}}>
        <WindowCard label="REVENUE.SYS" bodyClass="window-body window-body-yellow">
          <h3 style={{fontSize:22,marginBottom:18}}>Revenue Projections</h3>
          <div className="grid-2" style={{gap:12}}>
            {[{label:"Year 1",value:"$1.84M"},{label:"Year 2",value:"$6.18M"},{label:"Year 3",value:"$18.6M"},{label:"CAGR",value:"218%"}].map(s=>(
              <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:20}}>{s.value}</div></div>
            ))}
          </div>
        </WindowCard>
        <WindowCard label="MARGINS.SYS">
          <h3 style={{fontSize:22,marginBottom:18}}>Unit Economics</h3>
          <div className="grid-2" style={{gap:12}}>
            {[{label:"Gross Margin",value:"78%"},{label:"EBITDA (Y3)",value:"48%"},{label:"Break-even",value:"Mo. 26"},{label:"EBITDA+",value:"Mo. 22"}].map(s=>(
              <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:20}}>{s.value}</div></div>
            ))}
          </div>
        </WindowCard>
      </div>
      <WindowCard label="FUNDRAISE.SYS" bodyClass="window-body window-body-blue">
        <h3 style={{fontSize:22,marginBottom:16}}>Fundraising Roadmap</h3>
        <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
          {[{round:"Seed",amount:"$3M",use:"MVP + first 6 researchers + 2 sponsor pilots"},{round:"Series A",amount:"$12M",use:"Scale network, 3 regional hubs, full Terminal product"},{round:"Series B",amount:"$35–50M",use:"Global expansion, startup fund, protocol acquisitions"}].map(r=>(
            <div key={r.round} style={{flex:1,minWidth:200,padding:"16px",background:"#fff",border:"2px solid #1C1C27",borderRadius:10}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:4}}>{r.round.toUpperCase()}</div>
              <div style={{fontSize:24,fontWeight:700,color:"#E8323C",marginBottom:6}}>{r.amount}</div>
              <div style={{fontSize:13,color:"#6B6B7A",lineHeight:1.5}}>{r.use}</div>
            </div>
          ))}
        </div>
      </WindowCard>
      <div style={{marginTop:22}}>
        <WindowCard label="INVESTOR_TARGETS.SYS">
          <h3 style={{fontSize:20,marginBottom:14}}>Target Investors</h3>
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {["Paradigm","a16z crypto","Multicoin","Electric Capital","PL Ventures","Variant Fund","Delphi Digital"].map(i=>(
              <span key={i} className="ftag">{i}</span>
            ))}
          </div>
        </WindowCard>
      </div>
    </div>
    <Footer setPage={setPage}/>
  </div>
);

// ═══════════════════════════════════════════════════════════
// RESEARCH GRAPH PAGE
// ═══════════════════════════════════════════════════════════
const NODE_CONFIG = {
  paper:      {radius:14, color:"#E8323C",    labelColor:"#1C1C27"},
  researcher: {radius:16, color:"#F5D94E",    labelColor:"#1C1C27"},
  lab:        {radius:18, color:"#1C1C27",    labelColor:"#F2EFE9"},
  topic:      {radius:20, color:"#EAF0F6",    labelColor:"#1C1C27"},
};
const EDGE_CONFIG = {
  authored:  {color:"#E8323C",   dash:false},
  member_of: {color:"#1C1C27",   dash:false},
  covers:    {color:"#D8D4CC",   dash:true},
  topic:     {color:"#D8D4CC",   dash:true},
};

const buildGraphData = () => {
  const nodes=[], edges=[];
  const topics = Array.from(new Set(SEED_PAPERS.map(p=>p.topic)));
  topics.forEach(t=>nodes.push({id:`topic_${t}`,type:"topic",label:t,meta:{name:t}}));
  SEED_LABS.forEach(l=>nodes.push({id:l.id,type:"lab",label:l.name,meta:l}));
  SEED_PAPERS.forEach(p=>{
    nodes.push({id:`paper_${p.id}`,type:"paper",label:p.title.slice(0,30)+"…",meta:p});
    edges.push({source:`paper_${p.id}`,target:`topic_${p.topic}`,rel:"covers"});
    const lab=SEED_LABS.find(l=>l.name===p.lab);
    if(lab) edges.push({source:`paper_${p.id}`,target:lab.id,rel:"authored"});
  });
  SEED_RESEARCHERS.forEach(r=>{
    nodes.push({id:r.id,type:"researcher",label:r.name,meta:r});
    const lab=SEED_LABS.find(l=>l.name===r.lab||l.researchers.includes(r.name));
    if(lab) edges.push({source:r.id,target:lab.id,rel:"member_of"});
  });
  return {nodes,edges};
};

const runForce = (nodes,edges,W,H) => {
  for(let iter=0;iter<200;iter++){
    const cool=1-iter/200;
    nodes.forEach(a=>{ nodes.forEach(b=>{ if(a.id===b.id)return; const dx=b.x-a.x,dy=b.y-a.y,dist=Math.sqrt(dx*dx+dy*dy)||1; const f=800/(dist*dist); a.vx-=(dx/dist)*f; a.vy-=(dy/dist)*f; }); });
    const nm={};nodes.forEach(n=>{nm[n.id]=n;});
    edges.forEach(e=>{ const a=nm[e.source],b=nm[e.target]; if(!a||!b)return; const dx=b.x-a.x,dy=b.y-a.y,dist=Math.sqrt(dx*dx+dy*dy)||1,f=(dist-110)*0.03; a.vx+=(dx/dist)*f;a.vy+=(dy/dist)*f; b.vx-=(dx/dist)*f;b.vy-=(dy/dist)*f; });
    const speed=cool*0.85; const pad=30;
    nodes.forEach(n=>{ n.x=Math.max(pad,Math.min(W-pad,n.x+(n.vx||0)*speed)); n.y=Math.max(pad,Math.min(H-pad,n.y+(n.vy||0)*speed)); n.vx=(n.vx||0)*0.8;n.vy=(n.vy||0)*0.8; });
  }
  return nodes;
};

const ResearchGraphPage = ({ setPage }) => {
  const canvasRef = useRef(null);
  const stateRef  = useRef({nodes:[],edges:[],scale:1,ox:0,oy:0,drag:null,pan:null});
  const [selected,setSelected] = useState(null);
  const [highlight,setHighlight] = useState(null);
  const [cmd,setCmd] = useState("");
  const [cmdLog,setCmdLog] = useState(["> type 'help' for commands"]);
  const [graphReady,setGraphReady] = useState(false);

  useEffect(()=>{
    const {nodes,edges}=buildGraphData();
    const canvas=canvasRef.current; if(!canvas)return;
    const W=canvas.offsetWidth||740,H=canvas.offsetHeight||520;
    canvas.width=W; canvas.height=H;
    const positioned=runForce(nodes.map(n=>({...n,x:W/2+(Math.random()-0.5)*300,y:H/2+(Math.random()-0.5)*300,vx:0,vy:0})),edges,W,H);
    stateRef.current={...stateRef.current,nodes:positioned,edges}; setGraphReady(true);
  },[]);

  useEffect(()=>{ if(graphReady) draw(); },[graphReady,selected,highlight]);

  const draw = () => {
    const canvas=canvasRef.current; if(!canvas)return;
    const ctx=canvas.getContext("2d");
    const {nodes,edges,scale,ox,oy}=stateRef.current;
    const W=canvas.width,H=canvas.height;
    ctx.clearRect(0,0,W,H);
    ctx.save(); ctx.translate(ox,oy); ctx.scale(scale,scale);
    const nm={}; nodes.forEach(n=>{nm[n.id]=n;});
    edges.forEach(e=>{
      const a=nm[e.source],b=nm[e.target]; if(!a||!b)return;
      const isHL=highlight&&(highlight.has(a.id)&&highlight.has(b.id));
      const cfg=EDGE_CONFIG[e.rel]||EDGE_CONFIG.topic;
      ctx.beginPath(); ctx.strokeStyle=isHL?cfg.color:"#D8D4CC"; ctx.lineWidth=isHL?2:1;
      if(cfg.dash)ctx.setLineDash([4,4]); else ctx.setLineDash([]);
      ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); ctx.setLineDash([]);
    });
    nodes.forEach(n=>{
      const cfg=NODE_CONFIG[n.type]||NODE_CONFIG.topic;
      const isHL=highlight?highlight.has(n.id):false;
      const isSel=selected?.id===n.id;
      const dim=highlight&&!isHL;
      ctx.globalAlpha=dim?0.2:1;
      ctx.beginPath(); ctx.arc(n.x,n.y,cfg.radius+(isSel?3:0),0,Math.PI*2);
      ctx.fillStyle=cfg.color; ctx.fill();
      ctx.strokeStyle="#1C1C27"; ctx.lineWidth=isSel?3:2; ctx.stroke();
      ctx.globalAlpha=dim?0.15:0.85;
      ctx.font=`${isHL?"700":"400"} 10px 'Space Grotesk',sans-serif`;
      ctx.fillStyle="#1C1C27"; ctx.textAlign="center";
      ctx.fillText(n.label.slice(0,18),n.x,n.y+cfg.radius+13);
      ctx.globalAlpha=1;
    });
    ctx.restore();
  };

  const hitNode = (cx,cy) => {
    const {nodes,scale,ox,oy}=stateRef.current;
    const wx=(cx-ox)/scale,wy=(cy-oy)/scale;
    return nodes.find(n=>{ const cfg=NODE_CONFIG[n.type]||NODE_CONFIG.topic; return Math.sqrt((wx-n.x)**2+(wy-n.y)**2)<cfg.radius+4; })||null;
  };

  const getConnected = (nodeId) => {
    const {edges}=stateRef.current;
    const ids=new Set([nodeId]);
    edges.forEach(e=>{ if(e.source===nodeId)ids.add(e.target); if(e.target===nodeId)ids.add(e.source); });
    return ids;
  };

  const onMouseDown = (e) => {
    const rect=canvasRef.current.getBoundingClientRect();
    const cx=e.clientX-rect.left,cy=e.clientY-rect.top;
    const hit=hitNode(cx,cy);
    if(hit) stateRef.current.drag={node:hit,sx:cx,sy:cy,ox:hit.x,oy:hit.y};
    else stateRef.current.pan={sx:cx,sy:cy,sox:stateRef.current.ox,soy:stateRef.current.oy};
  };
  const onMouseMove = (e) => {
    const rect=canvasRef.current.getBoundingClientRect();
    const cx=e.clientX-rect.left,cy=e.clientY-rect.top;
    const s=stateRef.current;
    if(s.drag){
      s.drag.node.x=s.drag.ox+(cx-s.drag.sx)/s.scale;
      s.drag.node.y=s.drag.oy+(cy-s.drag.sy)/s.scale;
      draw();
    } else if(s.pan){
      s.ox=s.pan.sox+(cx-s.pan.sx); s.oy=s.pan.soy+(cy-s.pan.sy); draw();
    }
  };
  const onMouseUp = (e) => {
    const s=stateRef.current;
    if(s.drag){
      const rect=canvasRef.current.getBoundingClientRect();
      const moved=Math.abs(e.clientX-rect.left-s.drag.sx)+Math.abs(e.clientY-rect.top-s.drag.sy)<5;
      if(moved){const hit=s.drag.node;setSelected(hit);setHighlight(getConnected(hit.id));}
      s.drag=null;
    } else {s.pan=null;}
    draw();
  };
  const onWheel = (e) => {
    e.preventDefault();
    const s=stateRef.current;
    const rect=canvasRef.current.getBoundingClientRect();
    const cx=e.clientX-rect.left,cy=e.clientY-rect.top;
    const delta=e.deltaY>0?0.9:1.1;
    const ns=Math.max(0.35,Math.min(3,s.scale*delta));
    s.ox=cx-(cx-s.ox)*(ns/s.scale); s.oy=cy-(cy-s.oy)*(ns/s.scale); s.scale=ns; draw();
  };

  const runCmd = (raw) => {
    const c=raw.trim(); if(!c)return;
    const log=lines=>setCmdLog(p=>[...p.slice(-30),...lines]);
    const {nodes}=stateRef.current;
    if(c==="help") log(["> Commands: help | reset | top-papers | top-topics | topic [name] | researcher [name]"]);
    else if(c==="reset"){setSelected(null);setHighlight(null);log(["> Reset."]);}
    else if(c==="top-papers"){const top=[...SEED_PAPERS].sort((a,b)=>b.citations-a.citations).slice(0,3);const ids=new Set(top.map(p=>`paper_${p.id}`));setHighlight(ids);log(["> Top 3 papers by citations highlighted.",...top.map(p=>`  ${p.title.slice(0,40)} — ${p.citations} cites`)]);}
    else if(c==="top-topics"){const tm={};SEED_PAPERS.forEach(p=>{tm[p.topic]=(tm[p.topic]||0)+1;});const top=Object.entries(tm).sort((a,b)=>b[1]-a[1]);setHighlight(new Set(top.slice(0,3).map(([t])=>`topic_${t}`)));log(["> Top topics:",...top.slice(0,3).map(([t,n])=>`  ${t}: ${n} papers`)]);}
    else if(c.startsWith("topic ")){const q=c.slice(6).trim().toLowerCase();const m=nodes.filter(n=>n.type==="topic"&&n.label.toLowerCase().includes(q));setHighlight(new Set(m.map(n=>n.id)));log([m.length?`> Found ${m.length} topic(s) matching "${q}".`:`> No topics matched "${q}".`]);}
    else if(c.startsWith("researcher ")){const q=c.slice(11).trim().toLowerCase();const m=nodes.filter(n=>n.type==="researcher"&&n.meta?.name?.toLowerCase().includes(q));if(m[0]){setSelected(m[0]);setHighlight(getConnected(m[0].id));log([`> Found: ${m[0].label}`]);}else log([`> No researcher matched "${q}".`]);}
    else log([`> Unknown command: ${c}. Type 'help'.`]);
    draw();
  };

  const renderDetail = () => {
    if(!selected) return null;
    const m=selected.meta||{};
    const connCount=highlight?highlight.size-1:0;
    return (
      <div style={{padding:"18px 20px",borderTop:"2px solid #1C1C27"}}>
        <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:6}}>{selected.type.toUpperCase()}</div>
        <div style={{fontWeight:700,fontSize:16,marginBottom:4}}>{selected.label}</div>
        {selected.type==="paper" && <div style={{fontSize:13,color:"#6B6B7A",marginBottom:8}}>{m.university} · {m.year} · {m.citations} citations</div>}
        {selected.type==="researcher" && <div style={{fontSize:13,color:"#6B6B7A",marginBottom:8}}>ARS {calcARS(m).toFixed(1)} · {m.university}</div>}
        {selected.type==="lab" && <div style={{fontSize:13,color:"#6B6B7A",marginBottom:8}}>{m.papers} papers · {m.focus}</div>}
        {selected.type==="topic" && <div style={{fontSize:13,color:"#6B6B7A",marginBottom:8}}>{SEED_PAPERS.filter(p=>p.topic===m.name).length} papers</div>}
        <div style={{fontSize:12,color:"#6B6B7A"}}>{connCount} connection{connCount!==1?"s":""}</div>
      </div>
    );
  };

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/research-graph</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Research Graph</h1>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>Visual knowledge map. Papers, researchers, labs, topics.</p>
        <hr className="divider"/>
        <div className="grid-2" style={{gap:22,alignItems:"flex-start"}}>
          <div className="window-card">
            <div className="window-titlebar"><TrafficLights/><span className="titlebar-label">GRAPH_CANVAS.SYS</span></div>
            <canvas ref={canvasRef} style={{width:"100%",height:480,cursor:"grab"}}
              onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onWheel={onWheel}/>
            {renderDetail()}
          </div>
          <div>
            <WindowCard label=">_ GRAPH_TERMINAL" style={{marginBottom:20}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:12,minHeight:140,maxHeight:180,overflowY:"auto",marginBottom:12}}>
                {cmdLog.map((l,i)=><div key={i} style={{color:l.startsWith(">")?"#1C1C27":"#6B6B7A",lineHeight:1.7,fontSize:11}}>{l}</div>)}
              </div>
              <div style={{display:"flex",gap:8}}>
                <input className="inp" style={{fontFamily:"'Space Mono',monospace",fontSize:12,padding:"8px 12px"}} value={cmd} onChange={e=>setCmd(e.target.value)}
                  placeholder="help" onKeyDown={e=>{if(e.key==="Enter"){runCmd(cmd);setCmd("");}}}/>
                <button className="btn btn-ghost btn-sm" onClick={()=>{runCmd(cmd);setCmd("");}}>Run</button>
              </div>
            </WindowCard>
            <WindowCard label="LEGEND.SYS">
              {Object.entries(NODE_CONFIG).map(([type,cfg])=>(
                <div key={type} style={{display:"flex",alignItems:"center",gap:10,padding:"6px 0",borderBottom:"1px solid #D8D4CC"}}>
                  <div style={{width:16,height:16,borderRadius:"50%",background:cfg.color,border:"2px solid #1C1C27",flexShrink:0}}/>
                  <span style={{fontSize:13,textTransform:"capitalize",fontWeight:500}}>{type}</span>
                </div>
              ))}
              <div style={{marginTop:12,fontSize:11,color:"#6B6B7A",fontFamily:"'Space Mono',monospace"}}>Click node · Drag · Scroll to zoom · Double-click to open</div>
            </WindowCard>
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// PROFILE PAGE
// ═══════════════════════════════════════════════════════════
const ProfilePage = ({ user, setPage, showToast, onUserUpdate }) => {
  const [editing,setEditing] = useState(false);
  const [editForm,setEditForm] = useState(null);
  const researcher = user?.role==="researcher" ? authSvc.getResearcher(user.id) : null;
  const papers     = user ? authSvc.getPapersByUser(user.id) : [];
  const applications = user ? authSvc.getApplications(user.id) : [];
  const ars        = researcher ? calcARS(researcher) : 0;

  const startEdit = () => setEditForm({name:user.name,bio:researcher?.bio||"",university:researcher?.university||"",lab:researcher?.lab||"",organization:user.organization||""});
  const cancelEdit = () => {setEditing(false);setEditForm(null);};
  const saveEdit = () => {
    const updated=authSvc.updateProfile(user.id,editForm);
    onUserUpdate(updated); setEditing(false); setEditForm(null);
    showToast("Profile updated.","success");
  };

  if(!user) return <div className="page-wrap section"><p>Please sign in.</p></div>;

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/profile</div>
        <h1 style={{fontSize:42,marginBottom:8}}>Profile</h1>
        <hr className="divider"/>
        <div className="grid-2" style={{gap:22,alignItems:"flex-start"}}>
          <div>
            <WindowCard label="IDENTITY.SYS" style={{marginBottom:20}}>
              <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20}}>
                <div style={{width:56,height:56,borderRadius:"50%",background:"#F5D94E",border:"2px solid #1C1C27",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:700}}>{user.avatar}</div>
                <div>
                  <div style={{fontSize:20,fontWeight:700}}>{user.name}</div>
                  <div style={{fontSize:13,color:"#6B6B7A"}}>{user.email}</div>
                  <span className="ftag" style={{marginTop:4,display:"inline-block"}}>{user.role}</span>
                </div>
              </div>
              {!editing ? (<>
                {researcher && <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:12}}>{researcher.bio||"No bio yet."}</p>}
                {researcher && <div style={{fontSize:13,color:"#6B6B7A"}}>{researcher.university} · {researcher.lab}</div>}
                <button className="btn btn-ghost btn-sm" style={{marginTop:14}} onClick={()=>{setEditing(true);startEdit();}}>Edit Profile</button>
                {user.role==="researcher" && <button className="btn btn-primary btn-sm" style={{marginTop:8}} onClick={()=>setPage("submit-paper")}>Submit a Paper →</button>}
              </>) : (<>
                <div className="inp-group"><label className="inp-label">Name</label><input className="inp" value={editForm.name} onChange={e=>setEditForm(f=>({...f,name:e.target.value}))}/></div>
                {researcher && <>
                  <div className="inp-group"><label className="inp-label">Bio</label><textarea className="inp" rows={3} value={editForm.bio} onChange={e=>setEditForm(f=>({...f,bio:e.target.value}))}/></div>
                  <div className="inp-group"><label className="inp-label">University</label><input className="inp" value={editForm.university} onChange={e=>setEditForm(f=>({...f,university:e.target.value}))}/></div>
                  <div className="inp-group"><label className="inp-label">Lab</label><input className="inp" value={editForm.lab} onChange={e=>setEditForm(f=>({...f,lab:e.target.value}))}/></div>
                </>}
                <div style={{display:"flex",gap:10}}>
                  <button className="btn btn-primary btn-sm" onClick={saveEdit}>Save</button>
                  <button className="btn btn-ghost btn-sm" onClick={cancelEdit}>Cancel</button>
                </div>
              </>)}
            </WindowCard>

            {user.role==="researcher" && researcher && (
              <WindowCard label="ARS_SCORE.SYS" bodyClass="window-body window-body-yellow">
                <ArsBreakdown r={researcher}/>
              </WindowCard>
            )}
            {user.role==="sponsor" && (
              <WindowCard label="SPONSOR_PANEL.SYS" bodyClass="window-body window-body-blue">
                <h3 style={{fontSize:18,marginBottom:12}}>Sponsor Actions</h3>
                <button className="btn btn-primary btn-sm" style={{width:"100%",marginBottom:8,justifyContent:"center"}} onClick={()=>setPage("post-bounty")}>Post a Bounty</button>
                <button className="btn btn-ghost btn-sm" style={{width:"100%",marginBottom:8,justifyContent:"center"}} onClick={()=>setPage("bounties")}>View Bounties</button>
                <button className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={()=>setPage("sponsors")}>Sponsor Overview</button>
              </WindowCard>
            )}
            <WindowCard label="NEWSLETTERS.SYS" style={{marginTop:20}} bodyClass="window-body window-body-cream">
              <h3 style={{fontSize:18,marginBottom:16}}>Your Subscriptions</h3>
              {NEWSLETTERS.map(nl => (
                <NewsletterCard key={nl.id} nl={nl} email={user.email}/>
              ))}
            </WindowCard>
          </div>

          <div>
            {papers.length>0 && (
              <WindowCard label="MY_PAPERS.SYS" style={{marginBottom:20}}>
                {papers.map(p=>(
                  <div key={p.id} className="archive-row" onClick={()=>setPage(`paper:${p.id}`)}>
                    <div className="archive-icon" style={{background:"#F9F5DC"}}><IconPaperSmall/></div>
                    <div style={{flex:1}}>
                      <div className="archive-title" style={{fontSize:14}}>{p.title.slice(0,50)}…</div>
                      <div className="archive-meta">{p.year} // {p.topic}</div>
                    </div>
                  </div>
                ))}
              </WindowCard>
            )}
            <WindowCard label="APPLICATIONS.SYS" bodyClass="window-body window-body-cream">
              {applications.length===0 ? (
                <div>
                  <p style={{fontSize:14,color:"#6B6B7A",marginBottom:14}}>No applications yet.</p>
                  <button className="btn btn-primary btn-sm" onClick={()=>setPage("bounties")}>Browse Bounties →</button>
                </div>
              ) : applications.map(a=>(
                <div key={a.id} className="archive-row">
                  <div style={{flex:1}}>
                    <div className="archive-title" style={{fontSize:14}}>Bounty {a.bountyId}</div>
                    <div className="archive-meta">{new Date(a.appliedAt).toLocaleDateString()} // {a.status}</div>
                  </div>
                  <span className="ftag" style={{background:a.status==="pending"?"#FEF3C7":"#D4EDDA"}}>{a.status}</span>
                </div>
              ))}
            </WindowCard>

            {/* FOLLOWING panel */}
            {(()=>{
              const follows = followSvc.getAll(user.id);
              return (
                <WindowCard label="FOLLOWING.SYS" style={{marginTop:20}}>
                  {follows.length===0 ? (
                    <div>
                      <p style={{fontSize:13,color:"#6B6B7A",marginBottom:12}}>You're not following anything yet.</p>
                      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                        <button className="btn btn-outline btn-sm" onClick={()=>setPage("researchers")}>Follow Researchers</button>
                        <button className="btn btn-outline btn-sm" onClick={()=>setPage("launch")}>Follow Startups</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:12}}>
                        {follows.length} FOLLOW{follows.length!==1?"S":""}
                      </div>
                      {follows.map(f=>(
                        <div key={f.id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid #D8D4CC"}}>
                          <div style={{width:28,height:28,borderRadius:"50%",background:"#F5D94E",border:"1.5px solid #1C1C27",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0}}>
                            {f.targetName.charAt(0)}
                          </div>
                          <div style={{flex:1}}>
                            <div style={{fontSize:13,fontWeight:600}}>{f.targetName}</div>
                            <div style={{fontSize:10,fontFamily:"'Space Mono',monospace",color:"#6B6B7A",textTransform:"uppercase"}}>{f.type}</div>
                          </div>
                          <button className="btn btn-ghost btn-sm" style={{fontSize:11,padding:"4px 10px"}}
                            onClick={()=>followSvc.toggle(user.id,f.type,f.targetId,f.targetName)}>
                            Unfollow
                          </button>
                        </div>
                      ))}
                    </>
                  )}
                </WindowCard>
              );
            })()}
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// DOCS
// ═══════════════════════════════════════════════════════════
const DOCS_NAV = [
  {id:"docs",              label:"Overview"},
  {id:"docs-researchers",  label:"For Researchers"},
  {id:"docs-protocols",    label:"For Companies & Sponsors"},
  {id:"docs-builders",     label:"For Builders"},
  {id:"docs-standards",    label:"ARS Standards"},
  {id:"docs-governance",   label:"Governance"},
  {id:"docs-media",        label:"Media Kit"},
];

const DocsSidebar = ({ current, setPage }) => (
  <div className="docs-sidebar">
    <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.08em",color:"#6B6B7A",textTransform:"uppercase",marginBottom:12}}>Documentation</div>
    {DOCS_NAV.map(item=>(
      <button key={item.id} className={`docs-sidebar-link${current===item.id?" active":""}`} onClick={()=>setPage(item.id)}>{item.label}</button>
    ))}
  </div>
);

const DocsShell = ({ current, setPage, children, title, subtitle, fileTag }) => (
  <div>
    <div className="page-wrap section">
      <div style={{marginBottom:18}}>
        {fileTag && <div className="path-badge">{fileTag}</div>}
        <h1 style={{fontSize:42,marginBottom:6}}>{title}</h1>
        {subtitle && <p style={{fontSize:17,color:"#6B6B7A"}}>{subtitle}</p>}
      </div>
      <hr className="divider"/>
      <div className="docs-layout">
        <DocsSidebar current={current} setPage={setPage}/>
        <div className="docs-content">{children}</div>
      </div>
    </div>
    <Footer setPage={setPage}/>
  </div>
);

const DocSection = ({ title, children }) => (
  <div style={{marginBottom:36}}>
    <h3 style={{fontSize:22,marginBottom:14,paddingBottom:10,borderBottom:"2px solid #1C1C27"}}>{title}</h3>
    {children}
  </div>
);

const DocStep = ({ n, title, desc }) => (
  <div style={{display:"flex",gap:16,marginBottom:16}}>
    <div style={{width:32,height:32,borderRadius:8,background:"#F5D94E",border:"2px solid #1C1C27",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:14,flexShrink:0}}>{n}</div>
    <div><div style={{fontWeight:600,marginBottom:4}}>{title}</div><div style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6}}>{desc}</div></div>
  </div>
);

const DocsHomePage = ({ setPage }) => (
  <DocsShell current="docs" setPage={setPage} title="Documentation" subtitle="Everything you need to know about AthenaX." fileTag="/root/docs">
    <DocSection title="What is AthenaX?">
      <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27",marginBottom:14}}>AthenaX is a research coordination network that connects academic researchers, protocol sponsors, and builders in a single flywheel. Research gets funded. Ideas get built. Protocols get credibility.</p>
      <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        {["Researchers","Protocol Sponsors","Builders"].map(a=>(
          <span key={a} className="ftag">{a}</span>
        ))}
      </div>
    </DocSection>
    <DocSection title="Quick Start">
      <DocStep n="1" title="Choose your role" desc="Are you a researcher, protocol sponsor, or builder? Each has a different onboarding path."/>
      <DocStep n="2" title="Create an account" desc="Sign up and verify your affiliation — university, lab, or protocol."/>
      <DocStep n="3" title="Start contributing" desc="Submit papers, apply for bounties, or join a cohort."/>
      <DocStep n="4" title="Build reputation" desc="Your ARS score grows with each paper, review, citation, and bounty completion."/>
    </DocSection>
    <DocSection title="Explore Docs">
      <div className="grid-2" style={{gap:14}}>
        {DOCS_NAV.slice(1).map(d=>(
          <div key={d.id} className="archive-row" style={{cursor:"pointer"}} onClick={()=>setPage(d.id)}>
            <div className="archive-title" style={{fontSize:14}}>{d.label}</div>
          </div>
        ))}
      </div>
    </DocSection>
  </DocsShell>
);

const DocsResearchersPage = ({ setPage }) => (
  <DocsShell current="docs-researchers" setPage={setPage} title="For Researchers" subtitle="Get paid to do research." fileTag="/root/docs/researchers">
    <DocSection title="How Researchers Participate">
      <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27",marginBottom:16}}>Researchers submit papers, earn ARS scores, receive sponsor endorsements, and compete for bounties. Top researchers get placed in protocol roles via the Talent Marketplace.</p>
      <DocStep n="1" title="Submit a Paper" desc="Upload your research. It enters peer review immediately."/>
      <DocStep n="2" title="Earn ARS" desc="Citations, downloads, peer reviews, votes, and endorsements all contribute to your ARS score."/>
      <DocStep n="3" title="Apply for Bounties" desc="Compete for protocol-funded research challenges. Win by producing the best work."/>
      <DocStep n="4" title="Join a Cohort" desc="Top researchers join Builder Cohorts to turn their research into products."/>
    </DocSection>
    <DocSection title="ARS Formula">
      <WindowCard label="ARS_FORMULA.SYS" bodyClass="window-body window-body-yellow">
        <div style={{fontFamily:"'Space Mono',monospace",fontSize:12,lineHeight:1.8}}>
          ARS = (citations × 0.30)<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;+ (peerReviews × 0.25)<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;+ (min(downloads/1000, 20) × 0.15)<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;+ (min(votes/100, 20) × 0.15)<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;+ (sponsorEndorsements × 0.10)<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;+ (bountyCompletions × 0.05)<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;— max 10.0
        </div>
      </WindowCard>
    </DocSection>
  </DocsShell>
);

const DocsProtocolsPage = ({ setPage }) => (
  <DocsShell current="docs-protocols" setPage={setPage} title="For Protocols" subtitle="Fund research that matters." fileTag="/root/docs/protocols">
    <DocSection title="How Protocols Participate">
      <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27",marginBottom:16}}>Protocols fund research tracks, post bounties, sponsor cohorts, and access the Research Terminal. You get credentialed academic work on your protocol's specific research needs.</p>
      <DocStep n="1" title="Choose a funding model" desc="Sponsored programs, one-off bounties, or cohort sponsorship. Mix and match."/>
      <DocStep n="2" title="Define research scope" desc="Work with AthenaX to design a research track that addresses your protocol's needs."/>
      <DocStep n="3" title="Fund and monitor" desc="Track paper progress, ARS scores, and download metrics in real time."/>
      <DocStep n="4" title="Receive deliverables" desc="Open-access papers published under your protocol's sponsorship. Real academic credibility."/>
    </DocSection>
    <DocSection title="Pricing">
      <div className="grid-2" style={{gap:14}}>
        {[{name:"Pilot",price:"$20K–50K",desc:"90-day research pilot. One topic. 3–5 researchers."},{name:"Track",price:"$100K–300K",desc:"6-month full research track. Lab partnership."},{name:"Cohort Sponsor",price:"$250K+",desc:"Co-brand an entire Builder Cohort cycle."}].map(p=>(
          <div key={p.name} className="stat-card">
            <div className="stat-label">{p.name}</div>
            <div className="stat-value" style={{fontSize:20,color:"#E8323C",marginBottom:6}}>{p.price}</div>
            <div style={{fontSize:13,color:"#6B6B7A"}}>{p.desc}</div>
          </div>
        ))}
      </div>
    </DocSection>
  </DocsShell>
);

const DocsBuilderPage = ({ setPage }) => (
  <DocsShell current="docs-builders" setPage={setPage} title="For Builders" subtitle="Turn research into products." fileTag="/root/docs/builders">
    <DocSection title="The Builder Pipeline">
      <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27",marginBottom:16}}>Builders take validated research from the AthenaX archive and turn it into protocol-ready products. Each cohort runs 12 weeks with structured support, sponsor access, and prize pools.</p>
      <DocStep n="1" title="Browse Research" desc="Find validated papers with high ARS scores in your technical area."/>
      <DocStep n="2" title="Apply to a Cohort" desc="Submit a product concept based on existing AthenaX research."/>
      <DocStep n="3" title="Build in public" desc="12-week intensive. Weekly demos. Sponsor feedback."/>
      <DocStep n="4" title="Launch" desc="Graduate with distribution, funding, and community."/>
    </DocSection>
    <DocSection title="What You Get">
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        {["$20K stipend","Protocol introductions","Legal wrapper","Community distribution","12 weeks mentorship","Pitch day","Equity-free grants"].map(b=><span key={b} className="ftag">{b}</span>)}
      </div>
    </DocSection>
  </DocsShell>
);

const DocsStandardsPage = ({ setPage }) => (
  <DocsShell current="docs-standards" setPage={setPage} title="ARS Standards" subtitle="How reputation is calculated." fileTag="/root/docs/ars-standards">
    <DocSection title="AthenaX Reputation Score">
      <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27",marginBottom:16}}>The ARS is a composite score calculated from six verified data points. It is immutable once computed for a given snapshot, and updates every 24 hours.</p>
      <WindowCard label="ARS_WEIGHTS.SYS" bodyClass="window-body window-body-blue">
        {[["Citations","0.30","Number of citations from indexed papers"],["Peer Reviews","0.25","Number of completed peer reviews as reviewer"],["Downloads","0.15","Capped at 20k downloads"],["Votes","0.15","Community votes, capped at 2000"],["Sponsor Endorsements","0.10","Direct endorsements from verified protocol sponsors"],["Bounty Completions","0.05","Number of successfully completed bounties"]].map(([label,weight,desc])=>(
          <div key={label} style={{display:"flex",gap:12,padding:"10px 0",borderBottom:"1px solid #D8D4CC",alignItems:"center"}}>
            <div style={{width:40,fontFamily:"'Space Mono',monospace",fontSize:13,fontWeight:700,color:"#E8323C"}}>{weight}</div>
            <div style={{flex:1}}><div style={{fontWeight:600,fontSize:14}}>{label}</div><div style={{fontSize:12,color:"#6B6B7A"}}>{desc}</div></div>
          </div>
        ))}
      </WindowCard>
    </DocSection>
  </DocsShell>
);

const DocsGovernancePage = ({ setPage }) => (
  <DocsShell current="docs-governance" setPage={setPage} title="Governance" subtitle="How decisions get made." fileTag="/root/docs/governance">
    <DocSection title="Governance Model">
      <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27",marginBottom:16}}>AthenaX uses an optimistic governance model inspired by NounsDAO. High-ARS researchers and verified sponsors have voting weight on protocol decisions.</p>
      <div className="grid-2" style={{gap:14}}>
        {[{title:"Optimistic Execution",desc:"Proposals pass unless vetoed. Reduces coordination friction."},{title:"ARS-Weighted Voting",desc:"Voting weight is proportional to ARS score — not token holdings."},{title:"Sponsor Councils",desc:"Sponsors form councils with advisory rights, not veto power."},{title:"Builder Assembly",desc:"Cohort graduates form a builder assembly that votes on research tracks."}].map(g=>(
          <WindowCard key={g.title} label={`GOV: ${g.title.toUpperCase().replace(/ /g,"_")}`}>
            <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6}}>{g.desc}</p>
          </WindowCard>
        ))}
      </div>
    </DocSection>
  </DocsShell>
);

const DocsMediaPage = ({ setPage }) => (
  <DocsShell current="docs-media" setPage={setPage} title="Media Kit" subtitle="Assets for press and partners." fileTag="/root/docs/media">
    <DocSection title="Brand Guidelines">
      <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27",marginBottom:18}}>AthenaX is CC0. No rights reserved. All assets are open source and free to use.</p>
      <div className="grid-2" style={{gap:14,marginBottom:20}}>
        {[{name:"Primary Red",hex:"#E8323C"},{name:"Near-Black",hex:"#1C1C27"},{name:"Cream",hex:"#F2EFE9"},{name:"Yellow",hex:"#F5D94E"}].map(c=>(
          <div key={c.name} style={{padding:20,background:c.hex,border:"2px solid #1C1C27",borderRadius:10}}>
            <div style={{fontWeight:700,color:c.hex==="#F2EFE9"||c.hex==="#F5D94E"?"#1C1C27":"#fff",fontSize:14}}>{c.name}</div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:c.hex==="#F2EFE9"||c.hex==="#F5D94E"?"#1C1C27":"rgba(255,255,255,0.7)"}}>{c.hex}</div>
          </div>
        ))}
      </div>
      <WindowCard label="COPY_GUIDELINES.TXT">
        <div style={{fontSize:14,lineHeight:1.7}}>
          <div style={{marginBottom:8}}><strong>Use:</strong> AthenaX, research-backed, frontier technology, product launch</div>
          <div style={{marginBottom:8}}><strong>Avoid:</strong> Web3, blockchain innovation, decentralized future, disruptive</div>
          <div><strong>Tagline:</strong> "Researchers get paid. Protocols get credibility. Ideas become companies."</div>
        </div>
      </WindowCard>
    </DocSection>
  </DocsShell>
);

// ═══════════════════════════════════════════════════════════
// NEWSLETTER CARD — reusable sub/unsub widget
// ═══════════════════════════════════════════════════════════
const NewsletterCard = ({ nl, email }) => {
  const [subbed, setSubbed] = useState(() => email ? subscriberSvc.isSubscribed(email, nl.id) : false);
  const [localEmail, setLocalEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = () => {
    const addr = email || localEmail.trim();
    if (!addr || !addr.includes("@")) { _globalShowToast("Enter a valid email.", "error"); return; }
    setLoading(true);
    setTimeout(() => {
      if (subbed) {
        subscriberSvc.unsubscribe(addr, nl.id);
        setSubbed(false);
        _globalShowToast(`Unsubscribed from ${nl.name}.`, "info");
      } else {
        const r = subscriberSvc.subscribe(addr, nl.id);
        if (r.error) { _globalShowToast(r.error, "error"); }
        else { setSubbed(true); _globalShowToast(`Subscribed to ${nl.name}!`, "success"); }
      }
      setLoading(false);
    }, 350);
  };

  return (
    <WindowCard label={`NEWSLETTER: ${nl.id.toUpperCase()}`} bodyClass={subbed ? "window-body window-body-yellow" : "window-body"}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,marginBottom:14}}>
        <div>
          <h3 style={{fontSize:20,marginBottom:4}}>{nl.name}</h3>
          <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:10}}>{nl.freq.toUpperCase()}</div>
          <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6}}>{nl.desc}</p>
        </div>
        {subbed && (
          <div style={{flexShrink:0,background:"#D4EDDA",border:"1.5px solid #1C1C27",borderRadius:999,padding:"4px 12px",fontSize:11,fontWeight:700,letterSpacing:"0.05em",whiteSpace:"nowrap"}}>
            ✓ SUBSCRIBED
          </div>
        )}
      </div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>
        {nl.tags.map(t => <span key={t} className="ftag">{t}</span>)}
        <span className="ftag" style={{marginLeft:"auto",color:"#6B6B7A"}}>{(nl.count + (subbed ? 1 : 0)).toLocaleString()} readers</span>
      </div>
      <hr className="divider-sm"/>
      {!email && !subbed && (
        <div style={{display:"flex",gap:8,marginBottom:10}}>
          <input className="inp" style={{flex:1,padding:"9px 12px",fontSize:13}} value={localEmail}
            onChange={e=>setLocalEmail(e.target.value)} placeholder="your@email.com"
            onKeyDown={e=>e.key==="Enter"&&handle()}/>
        </div>
      )}
      <button
        className={subbed ? "btn btn-ghost btn-sm" : "btn btn-primary btn-sm"}
        style={{justifyContent:"center"}}
        onClick={handle} disabled={loading}>
        {loading ? <span className="spinner"/> : subbed ? "Unsubscribe" : "Subscribe →"}
      </button>
    </WindowCard>
  );
};

// ═══════════════════════════════════════════════════════════
// DIGEST / NEWSLETTER PAGE
// ═══════════════════════════════════════════════════════════
const DigestPage = ({ setPage, user, showToast }) => {
  const pastIssues = SEED_MEDIA.filter(m => m.type === "Essay" || m.type === "Log").slice(0, 4);

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/digest</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Research Digest</h1>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>Weekly dispatches from the AthenaX network. No noise, just signal.</p>
        <hr className="divider"/>

        {/* Subscription cards */}
        <div style={{marginBottom:52}}>
          <h2 style={{fontSize:28,marginBottom:6}}>Choose Your Lists</h2>
          <p style={{fontSize:15,color:"#6B6B7A",marginBottom:28}}>Subscribe to one or all three. Unsubscribe any time.</p>
          <div style={{display:"flex",flexDirection:"column",gap:18}}>
            {NEWSLETTERS.map(nl => (
              <NewsletterCard key={nl.id} nl={nl} email={user?.email || ""} showToast={showToast}/>
            ))}
          </div>
        </div>

        {/* Past issues */}
        <div>
          <h2 style={{fontSize:28,marginBottom:6}}>Past Issues</h2>
          <p style={{fontSize:15,color:"#6B6B7A",marginBottom:24}}>The archive. Everything is CC0.</p>
          {pastIssues.map(item => (
            <div key={item.id} className="archive-row" onClick={()=>setPage(`media:${item.id}`)}>
              <MediaIcon type={item.type}/>
              <div style={{flex:1}}>
                <div className="archive-title">{item.title}</div>
                <div className="archive-meta">{item.date} &nbsp;//&nbsp; {item.type}</div>
              </div>
              <span style={{color:"#6B6B7A",fontSize:18}}>→</span>
            </div>
          ))}
          <div style={{marginTop:16}}>
            <button className="link-arrow" onClick={()=>setPage("archive")}>View Full Archive →</button>
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// SUBMIT PAPER PAGE
// ═══════════════════════════════════════════════════════════
const SubmitPaperPage = ({ setPage, user, showToast }) => {
  const [form,setForm] = useState({title:"",abstract:"",topic:"ZK Proofs",coauthors:"",university:user?.university||"",lab:user?.lab||"",year:new Date().getFullYear(),file:""});
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));
  const submit = () => {
    if(!user){showToast("Sign in to submit a paper.","error");return;}
    if(!form.title||!form.abstract){showToast("Title and abstract are required.","error");return;}
    showToast("Paper submitted for peer review! You'll hear back within 14 days.","success");
    setPage("archive");
  };
  if(!user) return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/submit</div>
        <h1 style={{fontSize:42,marginBottom:16}}>Submit a Paper</h1>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:24}}>You need to be signed in as a researcher to submit.</p>
        <button className="btn btn-primary" onClick={()=>setPage("home")}>← Back to Home</button>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
  return (
    <div>
      <div className="page-wrap section" style={{maxWidth:720}}>
        <div className="path-badge">/root/submit</div>
        <h1 style={{fontSize:42,marginBottom:8}}>Submit a Paper</h1>
        <p style={{fontSize:16,color:"#6B6B7A",marginBottom:0}}>Open-access. Peer-reviewed. ARS-scored on acceptance.</p>
        <hr className="divider"/>
        <WindowCard label="PAPER_SUBMISSION.FORM">
          <div className="inp-group"><label className="inp-label">Paper Title *</label><input className="inp" value={form.title} onChange={set("title")} placeholder="A descriptive, full title"/></div>
          <div className="inp-group"><label className="inp-label">Abstract *</label><textarea className="inp" rows={5} value={form.abstract} onChange={set("abstract")} placeholder="250–500 words. Summarise the problem, method, and key findings."/></div>
          <div className="inp-group">
            <label className="inp-label">Research Topic</label>
            <select className="inp" value={form.topic} onChange={set("topic")}>
              {["ZK Proofs","DAO Governance","DeFi","Tokenomics","AI Agents","Protocol Economics","Security","AI Governance","Consensus","Privacy"].map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="grid-2" style={{gap:16}}>
            <div className="inp-group"><label className="inp-label">University / Institution</label><input className="inp" value={form.university} onChange={set("university")} placeholder="MIT, Oxford…"/></div>
            <div className="inp-group"><label className="inp-label">Research Lab</label><input className="inp" value={form.lab} onChange={set("lab")} placeholder="Your lab or group"/></div>
          </div>
          <div className="inp-group"><label className="inp-label">Co-Authors (optional)</label><input className="inp" value={form.coauthors} onChange={set("coauthors")} placeholder="Full names, comma-separated"/></div>
          <div className="inp-group"><label className="inp-label">Publication Year</label><input className="inp" type="number" value={form.year} onChange={set("year")} min="2020" max="2030"/></div>
          <div className="inp-group">
            <label className="inp-label">Paper File (PDF link or arXiv URL)</label>
            <input className="inp" value={form.file} onChange={set("file")} placeholder="https://arxiv.org/abs/…"/>
          </div>
          <div style={{background:"#F2EFE9",border:"1.5px solid #D8D4CC",borderRadius:8,padding:"12px 14px",fontSize:13,color:"#6B6B7A",marginBottom:16,lineHeight:1.6}}>
            Submitted papers enter a 14-day blind peer review. Accepted papers are published open-access and immediately contribute to your ARS score. All work is CC0.
          </div>
          <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={submit}>Submit for Review →</button>
        </WindowCard>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// APPLY AS LAB PAGE
// ═══════════════════════════════════════════════════════════
const ApplyLabPage = ({ setPage, showToast }) => {
  const [form,setForm] = useState({name:"",focus:"",university:"",contact:"",email:"",why:"",url:""});
  const set = k => e => setForm(f=>({...f,[k]:e.target.value}));
  const submit = () => {
    if(!form.name||!form.email||!form.why){showToast("Please fill all required fields.","error");return;}
    showToast("Lab application submitted! We'll review and respond within one week.","success");
    setPage("labs");
  };
  return (
    <div>
      <div className="page-wrap section" style={{maxWidth:680}}>
        <div className="path-badge">/root/network/labs/apply</div>
        <h1 style={{fontSize:42,marginBottom:8}}>Apply as a Research Lab</h1>
        <p style={{fontSize:16,color:"#6B6B7A",marginBottom:0}}>Join the AthenaX partner network. Get access to protocol sponsors, bounty funding, and the builder cohort pipeline.</p>
        <hr className="divider"/>
        <WindowCard label="LAB_APPLICATION.FORM">
          <div className="inp-group"><label className="inp-label">Lab Name *</label><input className="inp" value={form.name} onChange={set("name")} placeholder="e.g. Berkeley RDI"/></div>
          <div className="inp-group"><label className="inp-label">Research Focus *</label><input className="inp" value={form.focus} onChange={set("focus")} placeholder="e.g. Applied cryptography and ZK systems"/></div>
          <div className="inp-group"><label className="inp-label">University / Institution *</label><input className="inp" value={form.university} onChange={set("university")} placeholder="e.g. UC Berkeley"/></div>
          <div className="inp-group"><label className="inp-label">Primary Contact *</label><input className="inp" value={form.contact} onChange={set("contact")} placeholder="Name of lab director or PI"/></div>
          <div className="inp-group"><label className="inp-label">Email *</label><input className="inp" type="email" value={form.email} onChange={set("email")} placeholder="contact@lab.edu"/></div>
          <div className="inp-group"><label className="inp-label">Lab Website</label><input className="inp" value={form.url} onChange={set("url")} placeholder="https://yourlab.edu"/></div>
          <div className="inp-group"><label className="inp-label">Why join AthenaX? *</label><textarea className="inp" rows={3} value={form.why} onChange={set("why")} placeholder="What research are you working on and how would the network benefit your lab?"/></div>
          <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={submit}>Submit Application →</button>
        </WindowCard>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};
// ═══════════════════════════════════════════════════════════
// ABOUT PAGE
// ═══════════════════════════════════════════════════════════
const AboutPage = ({ setPage }) => (
  <div>
    <div className="page-wrap section">
      <div className="path-badge">/root/about</div>
      <h1 style={{fontSize:48,marginBottom:8}}>About AthenaX</h1>
      <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>AthenaX is the launch network for research-backed products — across AI, robotics, biotech, and developer tools. Every launch is credentialed. Every founder is ARS-scored.</p>
      <hr className="divider"/>
      <div className="grid-2" style={{gap:22,marginBottom:44}}>
        <WindowCard label="MISSION.TXT">
          <h3 style={{fontSize:22,marginBottom:14}}>Why We Exist</h3>
          <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27",marginBottom:14}}>The best research sits locked inside university labs, invisible to the companies building at the frontier. And the best product problems sit unlisted, unknown to the researchers who could solve them.</p>
          <p style={{fontSize:15,lineHeight:1.7,color:"#1C1C27"}}>AthenaX is the coordination layer between them. We fund open research, score it objectively, and turn the most validated ideas into funded startups.</p>
        </WindowCard>
        <WindowCard label="VALUES.TXT" bodyClass="window-body window-body-yellow">
          <h3 style={{fontSize:22,marginBottom:14}}>Principles</h3>
          {[
            ["Open by Default","All research published under CC0. No paywalls. No rights reserved."],
            ["Proof of Work","Reputation is earned through citations, peer reviews, and bounties — not credentials."],
            ["Public Goods First","The network exists to produce knowledge, not to capture it."],
            ["Research First","Every product on AthenaX must be grounded in indexed research."],
          ].map(([title,desc])=>(
            <div key={title} style={{marginBottom:14}}>
              <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>{title}</div>
              <div style={{fontSize:14,color:"#6B6B7A",lineHeight:1.5}}>{desc}</div>
            </div>
          ))}
        </WindowCard>
      </div>
      <div style={{marginBottom:44}}>
        <h2 style={{fontSize:32,marginBottom:6}}>The Team</h2>
        <p style={{fontSize:15,color:"#6B6B7A",marginBottom:28}}>AthenaX is built by a small, focused team.</p>
        <WindowCard label="TEAM.SYS" bodyClass="window-body window-body-cream">
          <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
            {["Founder & CEO","Research Lead","Protocol Relations","Engineering","Design"].map(role=>(
              <div key={role} style={{padding:"16px 20px",background:"#fff",border:"2px solid #1C1C27",borderRadius:10,minWidth:160}}>
                <div style={{width:40,height:40,borderRadius:"50%",background:"#F5D94E",border:"2px solid #1C1C27",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,marginBottom:10}}>?</div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"#6B6B7A",letterSpacing:"0.06em",textTransform:"uppercase"}}>{role}</div>
              </div>
            ))}
          </div>
        </WindowCard>
      </div>
      <WindowCard label="CONTACT.SYS" bodyClass="window-body window-body-blue">
        <h3 style={{fontSize:22,marginBottom:12}}>Get in Touch</h3>
        <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
          <button className="btn btn-primary" onClick={()=>setPage("sponsor-onboarding")}>Become a Sponsor →</button>
          <button className="btn btn-outline" onClick={()=>setPage("apply-lab")}>Join as a Lab →</button>
          <button className="btn btn-ghost" onClick={()=>setPage("apply-cohort")}>Apply to Cohort →</button>
        </div>
      </WindowCard>
    </div>
    <Footer setPage={setPage}/>
  </div>
);

// ═══════════════════════════════════════════════════════════
// FOUNDERS PAGE
// ═══════════════════════════════════════════════════════════
const FoundersPage = ({ setPage, user }) => {
  const founders = SEED_LAUNCHES.map(l => ({
    launch: l,
    founders: l.founders,
    totalARS: l.founders.reduce((a,f)=>a+f.ars,0)/l.founders.length,
  })).sort((a,b)=>b.totalARS-a.totalARS);

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/founders</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Founders</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>Research-backed founders who have launched products on AthenaX. Every founder is ARS-scored. Every product is grounded in indexed research.</p>
        <hr className="divider"/>
        <div className="grid-4" style={{gap:14,marginBottom:32}}>
          {[
            {label:"Founders on Platform",  value:SEED_LAUNCHES.reduce((a,l)=>a+l.founders.length,0)},
            {label:"Total Funding Raised",  value:"$18.4M"},
            {label:"Avg. Founder ARS",      value:(SEED_LAUNCHES.reduce((a,l)=>a+l.founders.reduce((b,f)=>b+f.ars,0)/l.founders.length,0)/SEED_LAUNCHES.length).toFixed(1)},
            {label:"Sectors Represented",   value:new Set(SEED_LAUNCHES.map(l=>l.sector)).size},
          ].map(s=>(
            <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:20}}>{s.value}</div></div>
          ))}
        </div>
        <WindowCard label="FOUNDER_DIRECTORY.SYS">
          {founders.map(({launch, founders:fList, totalARS})=>(
            <div key={launch.id} className="lb-row" style={{cursor:"pointer",padding:"16px 18px"}} onClick={()=>setPage(`launch-detail:${launch.id}`)}>
              <div style={{width:40,height:40,borderRadius:8,border:"1.5px solid #1C1C27",background:"#F9F5DC",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:16,flexShrink:0}}>
                {launch.name.charAt(0)}
              </div>
              <div style={{flex:1,marginLeft:12}}>
                <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                  <div className="lb-name">{fList.map(f=>f.name).join(", ")}</div>
                  <span className="topic-pill" style={{fontSize:10,padding:"2px 8px"}}>{launch.sector}</span>
                  <span className="ftag" style={{background:launch.stage==="Seed"?"#D4EDDA":"#EAF0F6",fontSize:10}}>{launch.stage}</span>
                </div>
                <div className="lb-meta">{launch.name} · {launch.category} · {launch.funding}</div>
                <div style={{display:"flex",gap:6,marginTop:4,flexWrap:"wrap"}}>
                  {fList.map(f=>(
                    <span key={f.name} style={{fontSize:11,fontFamily:"'Space Mono',monospace",color:"#6B6B7A"}}>{f.lab}</span>
                  ))}
                </div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:14,fontWeight:700,color:"#E8323C"}}>ARS {totalARS.toFixed(1)}</div>
                <div style={{fontSize:11,color:"#6B6B7A",marginTop:2}}>avg score</div>
                <div style={{fontSize:11,color:"#6B6B7A",marginTop:2}}>▲ {launch.votes.toLocaleString()} votes</div>
              </div>
            </div>
          ))}
        </WindowCard>
        <div style={{marginTop:22}}>
          <WindowCard label="ARE_YOU_A_FOUNDER.SYS" bodyClass="window-body window-body-yellow">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:16}}>
              <div>
                <h3 style={{fontSize:20,marginBottom:6}}>Launch Your Product on AthenaX</h3>
                <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6}}>ARS-scored researchers and cohort graduates can list research-backed products. Premier launches get investor intro blasts to 30+ Terminal subscribers.</p>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:8,flexShrink:0}}>
                <button className="btn btn-primary" onClick={()=>setPage("launch")}>Browse Launches →</button>
                <button className="btn btn-outline" onClick={()=>setPage("apply-cohort")}>Apply to Cohort</button>
              </div>
            </div>
          </WindowCard>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// INVESTORS PAGE
// ═══════════════════════════════════════════════════════════
const SEED_INVESTORS = [
  { id:"inv_1", name:"Andreessen Horowitz (a16z)", type:"Venture Capital", aum:"$42B", sectors:["AI & Agents","Developer Tools","Crypto & DeFi"], focus:"Backing research-grounded founders in AI and developer infrastructure.", portfolio:["ReasonFlow","AxonOS"], terminalSub:true, intros:21 },
  { id:"inv_2", name:"ARCH Venture Partners",     type:"Deep Tech VC",    aum:"$2.1B",sectors:["Biotech","AI & Agents","Infrastructure"],          focus:"Deep tech and life sciences — from synthetic biology platforms to AI-driven drug discovery.", portfolio:["GenomeForge"], terminalSub:true, intros:18 },
  { id:"inv_3", name:"Lux Capital",               type:"Science VC",      aum:"$4.5B", sectors:["Robotics","Biotech","Climate & Energy"],           focus:"Backing scientists and engineers building products at the edge of what is possible.", portfolio:["DexBot"], terminalSub:true, intros:14 },
  { id:"inv_4", name:"Sequoia Capital",            type:"Venture Capital", aum:"$85B",  sectors:["AI & Agents","Infrastructure","Developer Tools"],  focus:"Enduring companies built by exceptional founders with deep technical foundations.", portfolio:["EvalEngine","FluxNet"], terminalSub:true, intros:32 },
  { id:"inv_5", name:"Coatue Management",          type:"Hedge / Growth",  aum:"$50B",  sectors:["AI & Agents","Infrastructure"],                    focus:"Technology-led growth investing across AI infrastructure and foundation model tooling.", portfolio:["ReasonFlow"], terminalSub:true, intros:11 },
];

const InvestorsPage = ({ setPage, user }) => {
  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/investors</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Investors</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>Venture investors and funds using AthenaX Terminal to discover pre-formation founders and track ARS-velocity signals before the market does.</p>
        <hr className="divider"/>
        <div className="grid-4" style={{gap:14,marginBottom:32}}>
          {[
            {label:"Terminal Subscribers", value:SEED_INVESTORS.length},
            {label:"Investor Intros Made",  value:SEED_INVESTORS.reduce((a,i)=>a+i.intros,0)},
            {label:"Portfolio Launches",    value:SEED_INVESTORS.reduce((a,i)=>a+i.portfolio.length,0)},
            {label:"Sectors Covered",       value:new Set(SEED_INVESTORS.flatMap(i=>i.sectors)).size},
          ].map(s=>(
            <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:20}}>{s.value}</div></div>
          ))}
        </div>
        <div className="grid-2" style={{gap:22,marginBottom:22}}>
          {SEED_INVESTORS.map(inv=>(
            <WindowCard key={inv.id} label={`INVESTOR: ${inv.name.split(" ")[0].toUpperCase()}`}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                <div>
                  <h3 style={{fontSize:19,marginBottom:4}}>{inv.name}</h3>
                  <span className="ftag">{inv.type}</span>
                  {inv.terminalSub && <span className="ftag" style={{background:"#F5D94E",marginLeft:6}}>Terminal Subscriber</span>}
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontSize:18,fontWeight:700,color:"#E8323C"}}>{inv.aum}</div>
                  <div style={{fontSize:11,color:"#6B6B7A"}}>AUM</div>
                </div>
              </div>
              <p style={{fontSize:13,color:"#6B6B7A",lineHeight:1.6,marginBottom:12}}>{inv.focus}</p>
              <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
                {inv.sectors.map(s=><span key={s} className="topic-pill" style={{fontSize:10,padding:"2px 8px"}}>{s}</span>)}
              </div>
              <hr className="divider-sm"/>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:8}}>PORTFOLIO LAUNCHES</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {inv.portfolio.map(name=>{
                  const l=SEED_LAUNCHES.find(x=>x.name===name);
                  return l ? (
                    <button key={name} className="ftag" style={{cursor:"pointer",border:"1.5px solid #1C1C27"}} onClick={()=>setPage(`launch-detail:${l.id}`)}>
                      {name} ↗
                    </button>
                  ) : <span key={name} className="ftag">{name}</span>;
                })}
              </div>
              <div style={{marginTop:10,fontSize:12,color:"#6B6B7A",fontFamily:"'Space Mono',monospace"}}>{inv.intros} founder intros via AthenaX</div>
            </WindowCard>
          ))}
        </div>
        <WindowCard label="TERMINAL_ACCESS.SYS" bodyClass="window-body window-body-yellow">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:16}}>
            <div>
              <h3 style={{fontSize:20,marginBottom:6}}>Join as an Investor</h3>
              <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,maxWidth:480}}>Subscribe to AthenaX Terminal to track ARS velocity signals, get alerts when founders you follow launch products, and access the full citation graph across frontier research.</p>
            </div>
            <button className="btn btn-primary" onClick={()=>setPage("terminal")}>Open Terminal →</button>
          </div>
        </WindowCard>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// TOPICS PAGE — /topics/:slug
// ═══════════════════════════════════════════════════════════

const TopicsPage = ({ topicSlug, setPage }) => {
  const meta = TOPIC_META[topicSlug];
  if (!meta) return <PlaceholderPage title={`Topic: ${topicSlug}`} description="Topic not found." setPage={setPage}/>;

  const launches = SEED_LAUNCHES.filter(l => l.sector === meta.sector);
  const papers   = SEED_PAPERS.filter(p  => p.topic  === meta.sector || p.tags?.includes(meta.sector));
  const bounties = SEED_BOUNTIES.filter(b => b.topic  === meta.sector || b.topic?.includes(meta.label.split(" ")[0]));

  return (
    <div>
      <SEOMeta
        title={`${meta.label} Research & Products | AthenaX`}
        description={meta.desc}
      />
      <div className="page-wrap section">
        <div className="path-badge">/root/topics/{topicSlug}</div>
        <h1 style={{fontSize:48,marginBottom:8}}>{meta.label}</h1>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>{meta.desc}</p>
        <hr className="divider"/>

        {/* Stats */}
        <div className="grid-4" style={{gap:14,marginBottom:32}}>
          {[
            {label:"Launches",    value:launches.length},
            {label:"Papers",      value:papers.length||"—"},
            {label:"Open Bounties",value:bounties.length},
            {label:"Sector",      value:meta.label},
          ].map(s=>(
            <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:20}}>{s.value}</div></div>
          ))}
        </div>

        {/* Launches */}
        {launches.length>0 && (<>
          <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:8}}>
            <div><div className="path-badge">/root/topics/{topicSlug}/launches</div><h2 style={{fontSize:28}}>Launches</h2></div>
            <button className="link-arrow" onClick={()=>setPage("launch")}>All Launches →</button>
          </div>
          <hr className="divider"/>
          {launches.map(l=>(
            <div key={l.id} className="archive-row" style={{cursor:"pointer"}} onClick={()=>setPage(`launch-detail:${l.id}`)}>
              <div style={{width:38,height:38,borderRadius:7,border:"1.5px solid #1C1C27",background:"#F9F5DC",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:15,flexShrink:0}}>{l.name.charAt(0)}</div>
              <div style={{flex:1}}>
                <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                  <div className="archive-title">{l.name}</div>
                  <span className="ftag" style={{background:"#EAF0F6",fontSize:10}}>{l.qualityBadge}</span>
                  {l.launchedToday&&<span className="ftag" style={{background:"#D4EDDA",fontSize:10,fontWeight:700}}>✦ Today</span>}
                </div>
                <div className="archive-meta">{l.category} · {l.founders.map(f=>`ARS ${f.ars}`).join(" · ")}</div>
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center",flexShrink:0}}>
                <span className="ftag" style={{fontSize:11}}>▲ {l.votes}</span>
                <span className="ftag" style={{background:"#EAF0F6",fontSize:11}}>👁 {l.devViews?.toLocaleString()}</span>
                <span className="ftag" style={{background:l.stage==="Seed"?"#D4EDDA":"#EAF0F6",fontSize:11}}>{l.stage}</span>
              </div>
            </div>
          ))}
          <div style={{marginTop:28}}/>
        </>)}

        {/* Papers */}
        {papers.length>0 && (<>
          <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:8}}>
            <div><div className="path-badge">/root/topics/{topicSlug}/research</div><h2 style={{fontSize:28}}>Research</h2></div>
            <button className="link-arrow" onClick={()=>setPage("archive")}>Full Archive →</button>
          </div>
          <hr className="divider"/>
          {papers.map(p=>(
            <div key={p.id} className="archive-row" style={{cursor:"pointer"}} onClick={()=>setPage(`paper:${p.id}`)}>
              <IconPaperSmall/>
              <div style={{flex:1,marginLeft:10}}>
                <div className="archive-title">{p.title}</div>
                <div className="archive-meta">{p.year} // {p.lab} // {p.citations} cites</div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:12,fontWeight:700,color:"#E8323C"}}>{p.reviewScore}</div>
                <div style={{fontSize:10,color:"#6B6B7A"}}>score</div>
              </div>
            </div>
          ))}
          <div style={{marginTop:28}}/>
        </>)}

        {/* Bounties */}
        {bounties.length>0 && (<>
          <div style={{marginBottom:8}}><div className="path-badge">/root/topics/{topicSlug}/bounties</div><h2 style={{fontSize:28}}>Open Bounties</h2></div>
          <hr className="divider"/>
          {bounties.map(b=>(
            <div key={b.id} className="archive-row" style={{cursor:"pointer"}} onClick={()=>setPage("bounties")}>
              <div style={{flex:1}}>
                <div className="archive-title">{b.title}</div>
                <div className="archive-meta">{b.sponsor} · {b.reward} · {b.applicants} applicants</div>
              </div>
              <span className="ftag" style={{background:"#D4EDDA",flexShrink:0}}>{b.status}</span>
            </div>
          ))}
        </>)}

        {/* All topics index */}
        <div style={{marginTop:44}}>
          <WindowCard label="ALL_TOPICS.SYS" bodyClass="window-body window-body-yellow">
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:12}}>EXPLORE OTHER TOPICS</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {Object.entries(TOPIC_META).map(([slug,m])=>(
                <button key={slug} className="topic-pill" style={{cursor:"pointer",border:"none",fontFamily:"'Space Grotesk',sans-serif",background:slug===topicSlug?"#E8323C":"",color:slug===topicSlug?"#fff":""}}
                  onClick={()=>setPage(`topics:${slug}`)}>
                  {m.label}
                </button>
              ))}
            </div>
          </WindowCard>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// DASHBOARD PAGE  /dashboard
// ═══════════════════════════════════════════════════════════
const DashboardPage = ({ user, setPage, showToast }) => {
  if (!user) return (
    <div className="page-wrap section">
      <div className="path-badge">/root/dashboard</div>
      <h1 style={{fontSize:48,marginBottom:12}}>Dashboard</h1>
      <WindowCard label="SIGN_IN_REQUIRED.SYS" bodyClass="window-body window-body-yellow">
        <p style={{fontSize:15,marginBottom:16}}>Sign in to access your personal dashboard.</p>
        <div style={{display:"flex",gap:10}}>
          <button className="btn btn-primary" onClick={()=>setPage("home")}>Back to Home</button>
        </div>
      </WindowCard>
    </div>
  );

  const bookmarks = bookmarkSvc.getAll(user.id);
  const follows   = followSvc.getAll(user.id);
  const notifs    = notifSvc.getAll(user.id).slice(0,10);
  const votes     = dbRead(FOLLOW_KEYS.VOTES,[]).filter(v=>v.userId===user.id);

  const bookmarkedLaunches = bookmarks.map(b=>SEED_LAUNCHES.find(l=>l.id===b.launchId)).filter(Boolean);
  const votedLaunches      = votes.map(v=>SEED_LAUNCHES.find(l=>l.id===v.launchId)).filter(Boolean);
  const followedLaunches   = follows.filter(f=>f.type==="launch").map(f=>SEED_LAUNCHES.find(l=>l.id===f.targetId)).filter(Boolean);
  const followedResearchers= follows.filter(f=>f.type==="researcher");
  const followedTopics     = follows.filter(f=>f.type==="topic");

  const Section = ({title,label,empty,children}) => (
    <div style={{marginBottom:32}}>
      <WindowCard label={label}>
        {children || <p style={{fontSize:13,color:"#6B6B7A"}}>{empty}</p>}
      </WindowCard>
    </div>
  );

  const LaunchMini = ({launch}) => launch ? (
    <div className="archive-row" style={{cursor:"pointer"}} onClick={()=>setPage(`launch-detail:${launch.id}`)}>
      <div style={{width:32,height:32,borderRadius:6,border:"1.5px solid #1C1C27",background:"#F9F5DC",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,flexShrink:0}}>{launch.name.charAt(0)}</div>
      <div style={{flex:1,marginLeft:10}}>
        <div className="archive-title" style={{fontSize:14}}>{launch.name}</div>
        <div className="archive-meta">{launch.sector} · {launch.stage} · ▲ {launch.votes}</div>
      </div>
      <div style={{display:"flex",gap:6,flexShrink:0}}>
        <BookmarkButton user={user} launch={launch} showToast={showToast} size="sm"/>
      </div>
    </div>
  ) : null;

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/dashboard</div>
        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:8,flexWrap:"wrap",gap:12}}>
          <h1 style={{fontSize:48,marginBottom:0}}>Dashboard</h1>
          <span style={{fontFamily:"'Space Mono',monospace",fontSize:12,color:"#6B6B7A"}}>Welcome back, {user.name.split(" ")[0]}</span>
        </div>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>Your saves, votes, follows, and activity in one place.</p>
        <hr className="divider"/>

        {/* Stats strip */}
        <div className="grid-4" style={{gap:14,marginBottom:28}}>
          {[
            {label:"Saved Products",    value:bookmarks.length},
            {label:"Products Voted",    value:votes.length},
            {label:"Following",         value:follows.length},
            {label:"Notifications",     value:notifSvc.unread(user.id)},
          ].map(s=>(
            <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:22}}>{s.value}</div></div>
          ))}
        </div>

        <div className="grid-2" style={{gap:22}}>
          <div>
            {/* Saved products */}
            <Section label="SAVED_PRODUCTS.SYS" empty="No saved products yet. Bookmark launches from the feed.">
              {bookmarkedLaunches.length>0 && bookmarkedLaunches.map(l=><LaunchMini key={l.id} launch={l}/>)}
              {bookmarkedLaunches.length===0 && <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                <p style={{fontSize:13,color:"#6B6B7A",marginBottom:12}}>No saved products yet.</p>
                <button className="btn btn-outline btn-sm" onClick={()=>setPage("launch")}>Browse Launches →</button>
              </div>}
            </Section>

            {/* Voted products */}
            <Section label="VOTED_PRODUCTS.SYS" empty="You haven't voted on any launches yet.">
              {votedLaunches.length>0 ? votedLaunches.map(l=><LaunchMini key={l.id} launch={l}/>) :
                <div><p style={{fontSize:13,color:"#6B6B7A",marginBottom:12}}>Vote on launches to build your activity history.</p>
                <button className="btn btn-outline btn-sm" onClick={()=>setPage("launch")}>See Today's Launches →</button></div>}
            </Section>

            {/* Followed launches */}
            {followedLaunches.length>0 && (
              <Section label="FOLLOWED_PRODUCTS.SYS" empty="">
                {followedLaunches.map(l=><LaunchMini key={l.id} launch={l}/>)}
              </Section>
            )}
          </div>

          <div>
            {/* Following */}
            <div style={{marginBottom:32}}>
              <WindowCard label="FOLLOWING.SYS">
                {follows.length===0 ? (
                  <div>
                    <p style={{fontSize:13,color:"#6B6B7A",marginBottom:12}}>Follow researchers, topics, and products to personalise your feed.</p>
                    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                      <button className="btn btn-outline btn-sm" onClick={()=>setPage("researchers")}>Follow Researchers</button>
                      <button className="btn btn-outline btn-sm" onClick={()=>setPage("launch")}>Follow Products</button>
                    </div>
                  </div>
                ) : (
                  <>
                    {followedResearchers.length>0 && (
                      <div style={{marginBottom:12}}>
                        <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:8}}>RESEARCHERS ({followedResearchers.length})</div>
                        {followedResearchers.map(f=>(
                          <div key={f.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:"1px solid #D8D4CC"}}>
                            <div className="lb-avatar" style={{width:28,height:28,fontSize:11}}>{f.targetName.charAt(0)}</div>
                            <span style={{fontSize:13,fontWeight:600,flex:1}}>{f.targetName}</span>
                            <button style={{background:"none",border:"none",cursor:"pointer",fontSize:11,color:"#6B6B7A"}} onClick={()=>followSvc.toggle(user.id,f.type,f.targetId,f.targetName)}>Unfollow</button>
                          </div>
                        ))}
                      </div>
                    )}
                    {followedTopics.length>0 && (
                      <div>
                        <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:8}}>TOPICS ({followedTopics.length})</div>
                        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                          {followedTopics.map(f=>(
                            <span key={f.id} className="topic-pill" style={{cursor:"pointer"}} onClick={()=>setPage(`topics:${f.targetId}`)}>{f.targetName}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </WindowCard>
            </div>

            {/* Recent activity */}
            <WindowCard label="RECENT_ACTIVITY.SYS">
              {notifs.length===0 ? (
                <p style={{fontSize:13,color:"#6B6B7A"}}>No activity yet. Follow researchers and products to start your feed.</p>
              ) : notifs.map(n=>(
                <div key={n.id} style={{padding:"9px 0",borderBottom:"1px solid #D8D4CC",cursor:"pointer"}} onClick={()=>notifSvc.markOne(n.id)}>
                  <div style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                    <span style={{fontSize:9,fontFamily:"'Space Mono',monospace",letterSpacing:"0.05em",background:n.read?"#F2EFE9":"#F5D94E",border:"1.5px solid #1C1C27",borderRadius:4,padding:"2px 6px",flexShrink:0,marginTop:2}}>{n.kind.toUpperCase()}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:13,color:"#1C1C27",lineHeight:1.5}}>{n.text}</div>
                      <div style={{fontSize:10,fontFamily:"'Space Mono',monospace",color:"#6B6B7A",marginTop:2}}>{new Date(n.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                </div>
              ))}
              <button className="link-arrow" style={{marginTop:12,fontSize:12}} onClick={()=>setPage("feed")}>View Full Feed →</button>
            </WindowCard>
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// FEED PAGE  /feed  — personalised activity
// ═══════════════════════════════════════════════════════════
const FeedPage = ({ user, setPage, showToast }) => {
  if (!user) return (
    <div className="page-wrap section">
      <WindowCard label="SIGN_IN_REQUIRED.SYS" bodyClass="window-body window-body-yellow">
        <p style={{fontSize:15,marginBottom:16}}>Sign in to see your personalised feed.</p>
        <button className="btn btn-primary" onClick={()=>setPage("launch")}>Browse Launches Instead →</button>
      </WindowCard>
    </div>
  );

  const signals  = notifSvc.getFeedSignals(user.id);
  const follows  = followSvc.getAll(user.id);
  const notifs   = notifSvc.getAll(user.id);

  // Merge signals + recent launches + bounties for a rich feed
  const feedItems = [
    ...SEED_LAUNCHES.filter(l=>l.launchedToday).map(l=>({type:"new-launch",   ts:"2025-03-15",item:l})),
    ...signals.map((s,i)=>({type:s.kind, ts:"2025-03-14",item:s.item, label:s.label})),
    ...SEED_BOUNTIES.filter(b=>b.status==="open").slice(0,2).map(b=>({type:"bounty",ts:"2025-03-13",item:b})),
    ...SEED_LAUNCHES.sort((a,b)=>b.votes-a.votes).slice(0,3).map(l=>({type:"trending",ts:"2025-03-12",item:l})),
  ].slice(0,20);

  const hasFollows = follows.length>0;

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/feed</div>
        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:8,flexWrap:"wrap",gap:12}}>
          <h1 style={{fontSize:48,marginBottom:0}}>Your Feed</h1>
          <button className="link-arrow" onClick={()=>setPage("dashboard")}>← Dashboard</button>
        </div>
        <p style={{fontSize:17,color:"#6B6B7A",marginBottom:0}}>
          {hasFollows ? `Activity from the ${follows.length} researchers, topics, and products you follow.` : "Follow researchers and products to personalise this feed."}
        </p>
        <hr className="divider"/>

        {!hasFollows && (
          <WindowCard label="GET_STARTED.SYS" bodyClass="window-body window-body-yellow" style={{marginBottom:28}}>
            <h3 style={{fontSize:18,marginBottom:10}}>Personalise Your Feed</h3>
            <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:16}}>Follow researchers to see their new papers. Follow products to track updates. Follow topics to discover new launches in areas you care about.</p>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              <button className="btn btn-primary btn-sm" onClick={()=>setPage("researchers")}>Follow Researchers →</button>
              <button className="btn btn-outline btn-sm" onClick={()=>setPage("launch")}>Browse Launches →</button>
            </div>
          </WindowCard>
        )}

        {feedItems.length===0 ? (
          <WindowCard label="EMPTY_FEED.SYS"><p style={{fontSize:13,color:"#6B6B7A"}}>No feed items yet. Follow some researchers or products.</p></WindowCard>
        ) : feedItems.map((fi,i)=>{
          if (fi.type==="new-launch"||fi.type==="trending") {
            const l = fi.item;
            return (
              <div key={i} className="archive-row" style={{cursor:"pointer"}} onClick={()=>setPage(`launch-detail:${l.id}`)}>
                <div style={{width:36,height:36,borderRadius:7,border:"1.5px solid #1C1C27",background:"#F9F5DC",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:14,flexShrink:0}}>{l.name.charAt(0)}</div>
                <div style={{flex:1,marginLeft:10}}>
                  <div style={{display:"flex",gap:6,marginBottom:3,flexWrap:"wrap"}}>
                    <span style={{fontSize:10,fontFamily:"'Space Mono',monospace",letterSpacing:"0.05em",background:fi.type==="new-launch"?"#D4EDDA":"#EAF0F6",border:"1.5px solid #1C1C27",borderRadius:4,padding:"2px 6px"}}>{fi.type==="new-launch"?"NEW LAUNCH":"TRENDING"}</span>
                    <span className="topic-pill" style={{fontSize:10,padding:"2px 8px"}}>{l.sector}</span>
                  </div>
                  <div className="archive-title" style={{fontSize:14}}>{l.name}</div>
                  <div className="archive-meta">{l.category} · {l.founders.map(f=>`ARS ${f.ars}`).join(" · ")}</div>
                </div>
                <div style={{display:"flex",gap:6,flexShrink:0,alignItems:"center"}}>
                  <span className="ftag" style={{fontSize:11}}>▲ {l.votes}</span>
                  <BookmarkButton user={user} launch={l} showToast={showToast} size="sm"/>
                </div>
              </div>
            );
          }
          if (fi.type==="paper") {
            const p = fi.item;
            return (
              <div key={i} className="archive-row" style={{cursor:"pointer"}} onClick={()=>setPage(`paper:${p.id}`)}>
                <IconPaperSmall/>
                <div style={{flex:1,marginLeft:10}}>
                  <div style={{marginBottom:3}}><span style={{fontSize:10,fontFamily:"'Space Mono',monospace",background:"#F9F5DC",border:"1.5px solid #1C1C27",borderRadius:4,padding:"2px 6px"}}>PAPER</span>{fi.label&&<span style={{fontSize:11,color:"#6B6B7A",marginLeft:8}}>{fi.label}</span>}</div>
                  <div className="archive-title" style={{fontSize:14}}>{p.title}</div>
                  <div className="archive-meta">{p.lab} · {p.citations} citations</div>
                </div>
              </div>
            );
          }
          if (fi.type==="bounty") {
            const b = fi.item;
            return (
              <div key={i} className="archive-row" style={{cursor:"pointer"}} onClick={()=>setPage("bounties")}>
                <div className="archive-icon" style={{background:"#D4EDDA",flexShrink:0}}><IconBounties size={16}/></div>
                <div style={{flex:1}}>
                  <div style={{marginBottom:3}}><span style={{fontSize:10,fontFamily:"'Space Mono',monospace",background:"#D4EDDA",border:"1.5px solid #1C1C27",borderRadius:4,padding:"2px 6px"}}>BOUNTY OPEN</span></div>
                  <div className="archive-title" style={{fontSize:14}}>{b.title}</div>
                  <div className="archive-meta">{b.sponsor} · {b.reward} · {b.applicants} applicants</div>
                </div>
                <span className="ftag" style={{background:"#D4EDDA",flexShrink:0}}>{b.status}</span>
              </div>
            );
          }
          return null;
        })}
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// ADMIN PAGE  /admin  — moderation + operational workflows
// ═══════════════════════════════════════════════════════════
const AdminPage = ({ user, setPage, showToast }) => {
  if (!user || user.role !== "admin") return (
    <div className="page-wrap section">
      <WindowCard label="ACCESS_DENIED.SYS" bodyClass="window-body window-body-yellow">
        <p style={{fontSize:15,marginBottom:14}}>Admin access required. Sign in as admin@athenax.io.</p>
        <button className="btn btn-outline btn-sm" onClick={()=>setPage("home")}>← Home</button>
      </WindowCard>
    </div>
  );

  const [tab, setTab] = useState("launches");

  // Simulated moderation queues
  const PENDING_LAUNCHES = SEED_LAUNCHES.slice(0,3).map(l=>({...l, status:"pending_review", submittedAt:"2025-03-14"}));
  const PENDING_PAPERS   = SEED_PAPERS.slice(0,2).map(p=>({...p, status:"pending_review"}));
  const PENDING_BOUNTIES = SEED_BOUNTIES.slice(0,1).map(b=>({...b, status:"pending_review"}));
  const PENDING_COHORTS  = [{id:"ca_1",name:"Dr. Sana Mirza",product:"NeuroBench",track:"AI Safety",ars:7.2,submitted:"2025-03-13"},{id:"ca_2",name:"Team QuantumNet",product:"ProofNet",track:"Crypto & DeFi",ars:6.8,submitted:"2025-03-12"}];

  const approve = (type, name) => showToast(`✓ Approved: ${name}`,"success");
  const reject  = (type, name) => showToast(`✗ Rejected: ${name}`, "info");

  const TabBtn = ({id,label,count}) => (
    <button className={tab===id?"btn btn-ghost btn-sm":"btn btn-outline btn-sm"} style={tab===id?{background:"#F5D94E"}:{}} onClick={()=>setTab(id)}>
      {label} {count>0&&<span style={{fontFamily:"'Space Mono',monospace",fontSize:10,marginLeft:4,color:"#E8323C",fontWeight:700}}>({count})</span>}
    </button>
  );

  const QueueRow = ({name, meta, onApprove, onReject}) => (
    <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:"1px solid #D8D4CC",flexWrap:"wrap"}}>
      <div style={{flex:1}}>
        <div style={{fontSize:14,fontWeight:600,marginBottom:2}}>{name}</div>
        <div style={{fontSize:12,color:"#6B6B7A",fontFamily:"'Space Mono',monospace"}}>{meta}</div>
      </div>
      <div style={{display:"flex",gap:8,flexShrink:0}}>
        <button className="btn btn-primary btn-sm" onClick={onApprove}>✓ Approve</button>
        <button className="btn btn-ghost btn-sm" onClick={onReject}>✗ Reject</button>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/admin</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Admin</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>Moderation queue, platform operations, and system health.</p>
        <hr className="divider"/>

        {/* System health */}
        <div className="grid-4" style={{gap:14,marginBottom:28}}>
          {[
            {label:"Pending Launches",  value:PENDING_LAUNCHES.length, color:"#E8323C"},
            {label:"Pending Papers",    value:PENDING_PAPERS.length,   color:"#E8323C"},
            {label:"Cohort Apps",       value:PENDING_COHORTS.length,  color:"#E8323C"},
            {label:"Open Bounties",     value:SEED_BOUNTIES.length,    color:"#15803D"},
          ].map(s=>(
            <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:22,color:s.color}}>{s.value}</div></div>
          ))}
        </div>

        {/* Tab bar */}
        <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:20}}>
          <TabBtn id="launches" label="Launch Queue"   count={PENDING_LAUNCHES.length}/>
          <TabBtn id="papers"   label="Paper Queue"    count={PENDING_PAPERS.length}/>
          <TabBtn id="cohorts"  label="Cohort Apps"    count={PENDING_COHORTS.length}/>
          <TabBtn id="bounties" label="Bounty Review"  count={PENDING_BOUNTIES.length}/>
          <TabBtn id="platform" label="Platform Stats" count={0}/>
        </div>

        {tab==="launches" && (
          <WindowCard label="LAUNCH_MODERATION.SYS">
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>PENDING LAUNCH SUBMISSIONS</div>
            {PENDING_LAUNCHES.map(l=>(
              <QueueRow key={l.id} name={l.name}
                meta={`${l.sector} · ${l.founders.map(f=>`ARS ${f.ars}`).join(" · ")} · Tier: ${l.tier||"standard"} · Submitted ${l.submittedAt}`}
                onApprove={()=>approve("launch",l.name)} onReject={()=>reject("launch",l.name)}/>
            ))}
          </WindowCard>
        )}

        {tab==="papers" && (
          <WindowCard label="PAPER_REVIEW_QUEUE.SYS">
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>PENDING RESEARCH SUBMISSIONS</div>
            {PENDING_PAPERS.map(p=>(
              <QueueRow key={p.id} name={p.title.slice(0,60)+"…"}
                meta={`${p.lab} · ${p.topic} · ${p.year}`}
                onApprove={()=>approve("paper",p.title.slice(0,30))} onReject={()=>reject("paper",p.title.slice(0,30))}/>
            ))}
          </WindowCard>
        )}

        {tab==="cohorts" && (
          <WindowCard label="COHORT_APPLICATION_REVIEW.SYS">
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>PENDING COHORT APPLICATIONS</div>
            {PENDING_COHORTS.map(c=>(
              <QueueRow key={c.id} name={`${c.name} — ${c.product}`}
                meta={`Track: ${c.track} · ARS ${c.ars} · Submitted ${c.submitted}`}
                onApprove={()=>approve("cohort",c.product)} onReject={()=>reject("cohort",c.product)}/>
            ))}
          </WindowCard>
        )}

        {tab==="bounties" && (
          <WindowCard label="BOUNTY_REVIEW_QUEUE.SYS">
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.07em",color:"#6B6B7A",marginBottom:14}}>PENDING BOUNTY SUBMISSIONS</div>
            {PENDING_BOUNTIES.map(b=>(
              <QueueRow key={b.id} name={b.title.slice(0,60)+"…"}
                meta={`${b.sponsor} · ${b.reward} · ${b.topic}`}
                onApprove={()=>approve("bounty",b.title.slice(0,30))} onReject={()=>reject("bounty",b.title.slice(0,30))}/>
            ))}
          </WindowCard>
        )}

        {tab==="platform" && (
          <div className="grid-2" style={{gap:22}}>
            <WindowCard label="PLATFORM_METRICS.SYS">
              {[
                {label:"Total Researchers",   value:SEED_RESEARCHERS.length},
                {label:"Indexed Papers",       value:SEED_PAPERS.length},
                {label:"Live Launches",        value:SEED_LAUNCHES.length},
                {label:"Active Sponsors",      value:SEED_SPONSORS.length},
                {label:"Open Bounties",        value:SEED_BOUNTIES.length},
                {label:"Companies Listed",     value:SEED_STARTUPS.length},
              ].map(m=>(
                <div key={m.label} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #D8D4CC",fontSize:13}}>
                  <span style={{color:"#6B6B7A"}}>{m.label}</span>
                  <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700}}>{m.value}</span>
                </div>
              ))}
            </WindowCard>
            <WindowCard label="REVENUE_TRACKING.SYS" bodyClass="window-body window-body-yellow">
              {[
                {label:"Launch packages (est.)",   value:"$42K"},
                {label:"Terminal subs (est.)",     value:"$140K/mo"},
                {label:"Talent placement (est.)",  value:"$180K"},
                {label:"Bounty fees (10%)",        value:"$21K"},
                {label:"Sponsored programs",       value:"$280K"},
              ].map(m=>(
                <div key={m.label} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #D8D4CC",fontSize:13}}>
                  <span style={{color:"#6B6B7A"}}>{m.label}</span>
                  <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700,color:"#15803D"}}>{m.value}</span>
                </div>
              ))}
            </WindowCard>
          </div>
        )}
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// SPONSOR DASHBOARD  /sponsor-dashboard
// ═══════════════════════════════════════════════════════════
const SponsorDashboardPage = ({ user, setPage, showToast }) => {
  if (!user || !["sponsor","admin"].includes(user.role)) return (
    <div className="page-wrap section">
      <WindowCard label="ACCESS.SYS" bodyClass="window-body window-body-yellow">
        <p style={{fontSize:15,marginBottom:14}}>Sponsor or company account required.</p>
        <button className="btn btn-outline btn-sm" onClick={()=>setPage("sponsor-onboarding")}>Apply to Sponsor →</button>
      </WindowCard>
    </div>
  );

  const sponsorName = user.organization || user.name;
  const myBounties  = SEED_BOUNTIES.filter(b=>b.sponsor===sponsorName);
  const myLaunches  = SEED_LAUNCHES.filter(l=>l.sponsors.some(s=>s.includes(sponsorName.split(" ")[0])));
  const sponsor     = SEED_SPONSORS.find(s=>s.name.toLowerCase().includes(sponsorName.split(" ")[0].toLowerCase())) || SEED_SPONSORS[0];

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/sponsor/dashboard</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Sponsor Dashboard</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>Your research programs, bounties, launch analytics, and hiring pipeline.</p>
        <hr className="divider"/>

        {/* ROI strip */}
        <div className="grid-4" style={{gap:14,marginBottom:28}}>
          {[
            {label:"Research Programs",   value:sponsor.programs},
            {label:"Total Committed",     value:sponsor.amount},
            {label:"Active Bounties",     value:myBounties.length},
            {label:"Products Launched",   value:Math.max(myLaunches.length,1)},
          ].map(s=>(
            <div key={s.label} className="stat-card"><div className="stat-label">{s.label}</div><div className="stat-value" style={{fontSize:20}}>{s.value}</div></div>
          ))}
        </div>

        <div className="grid-2" style={{gap:22}}>
          <div>
            <WindowCard label="RESEARCH_PROGRAMS.SYS" style={{marginBottom:22}}>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:12}}>ACTIVE PROGRAMS</div>
              <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:14}}>{sponsor.why}</p>
              <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
                {["Research sponsorship","ARS researcher access","Bounty posting","Launch co-branding"].map(b=><span key={b} className="ftag" style={{fontSize:11}}>✓ {b}</span>)}
              </div>
              <button className="btn btn-outline btn-sm" onClick={()=>setPage("sponsor-onboarding")}>Manage Programs →</button>
            </WindowCard>

            <WindowCard label="ACTIVE_BOUNTIES.SYS" style={{marginBottom:22}}>
              {myBounties.length===0
                ? <div><p style={{fontSize:13,color:"#6B6B7A",marginBottom:12}}>No active bounties. Post a research challenge to engage ARS-scored researchers.</p>
                    <button className="btn btn-primary btn-sm" onClick={()=>setPage("post-bounty")}>Post a Bounty →</button>
                  </div>
                : myBounties.map(b=>(
                    <div key={b.id} style={{padding:"10px 0",borderBottom:"1px solid #D8D4CC"}}>
                      <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{b.title.slice(0,55)}…</div>
                      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                        <span className="ftag" style={{background:"#D4EDDA",fontSize:11}}>{b.status}</span>
                        <span className="ftag" style={{fontSize:11}}>{b.reward}</span>
                        <span className="ftag" style={{fontSize:11}}>{b.applicants} applicants</span>
                      </div>
                    </div>
                  ))
              }
            </WindowCard>
          </div>

          <div>
            <WindowCard label="LAUNCH_ANALYTICS.SYS" style={{marginBottom:22}} bodyClass="window-body window-body-blue">
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:12}}>PRODUCTS LAUNCHED VIA SPONSORSHIP</div>
              {(myLaunches.length>0?myLaunches:SEED_LAUNCHES.slice(0,2)).map(l=>(
                <div key={l.id} style={{padding:"10px 0",borderBottom:"1px solid #D8D4CC",cursor:"pointer"}} onClick={()=>setPage(`launch-detail:${l.id}`)}>
                  <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{l.name}</div>
                  <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                    <span className="ftag" style={{fontSize:11}}>▲ {l.votes}</span>
                    <span className="ftag" style={{background:"#EAF0F6",fontSize:11}}>👁 {l.devViews?.toLocaleString()}</span>
                    <span className="ftag" style={{background:"#D4EDDA",fontSize:11}}>⬡ {l.investorRegs} investors</span>
                  </div>
                </div>
              ))}
            </WindowCard>

            <WindowCard label="TALENT_PIPELINE.SYS" bodyClass="window-body window-body-yellow">
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,letterSpacing:"0.06em",color:"#6B6B7A",marginBottom:12}}>HIRING ACTIVITY</div>
              {[
                {label:"Researchers reached",   value:"847"},
                {label:"Applications received", value:"23"},
                {label:"Interviews scheduled",  value:"6"},
                {label:"Hires via AthenaX",     value:"2"},
              ].map(m=>(
                <div key={m.label} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #D8D4CC",fontSize:13}}>
                  <span style={{color:"#6B6B7A"}}>{m.label}</span>
                  <span style={{fontFamily:"'Space Mono',monospace",fontWeight:700}}>{m.value}</span>
                </div>
              ))}
              <button className="btn btn-outline btn-sm" style={{marginTop:12}} onClick={()=>setPage("talent")}>Browse Researchers →</button>
            </WindowCard>
          </div>
        </div>
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// RESEARCHER ONBOARDING  /researcher-onboarding
// ═══════════════════════════════════════════════════════════
const ResearcherOnboardingPage = ({ user, setPage, showToast }) => {
  const [step, setStep] = useState(1);
  const [arxivId, setArxivId] = useState("");
  const [imported, setImported] = useState([]);
  const STEPS = ["Claim Profile","Import Papers","Generate ARS","Go Live"];

  if (!user) return (
    <div className="page-wrap section">
      <WindowCard label="SIGN_IN_REQUIRED.SYS" bodyClass="window-body window-body-yellow">
        <p style={{fontSize:15,marginBottom:14}}>Sign in or register as a researcher to begin.</p>
        <button className="btn btn-primary" onClick={()=>setPage("home")}>← Home</button>
      </WindowCard>
    </div>
  );

  const researcher = SEED_RESEARCHERS.find(r=>r.userId===user.id);
  const ars = researcher ? (user.id === "user_001" ? 8.2 : 7.1) : 0;

  const handleImport = () => {
    if (!arxivId.trim()) { showToast("Enter an arXiv ID.","error"); return; }
    const fakeTitle = `Paper ${arxivId.toUpperCase()} — Imported Research`;
    setImported(prev=>[...prev, {id:arxivId, title:fakeTitle, citations:Math.floor(Math.random()*500+50)}]);
    setArxivId(""); showToast("Paper imported successfully!","success");
  };

  return (
    <div>
      <div className="page-wrap section">
        <div className="path-badge">/root/researcher/onboarding</div>
        <h1 style={{fontSize:48,marginBottom:8}}>Researcher Onboarding</h1>
        <p style={{fontSize:17,color:"#6B6B7A"}}>Set up your ARS-scored profile to unlock bounties, hiring, and cohort eligibility.</p>
        <hr className="divider"/>

        {/* Progress */}
        <div style={{display:"flex",gap:0,marginBottom:32}}>
          {STEPS.map((s,i)=>(
            <div key={s} style={{flex:1,textAlign:"center"}}>
              <div style={{width:32,height:32,borderRadius:"50%",border:"2px solid #1C1C27",background:step>i+1?"#F5D94E":step===i+1?"#E8323C":"#fff",color:step>i+1?"#1C1C27":step===i+1?"#fff":"#6B6B7A",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 6px",fontSize:13,fontWeight:700}}>
                {step>i+1?"✓":i+1}
              </div>
              <div style={{fontSize:11,fontFamily:"'Space Mono',monospace",color:step===i+1?"#E8323C":"#6B6B7A"}}>{s}</div>
            </div>
          ))}
        </div>

        {step===1 && (
          <WindowCard label="CLAIM_PROFILE.SYS">
            <h3 style={{fontSize:20,marginBottom:12}}>Step 1 — Claim Your Researcher Profile</h3>
            <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>Your profile is pre-populated from your registration details. Confirm your university, lab, and research focus to activate ARS scoring.</p>
            {researcher && (
              <div style={{marginBottom:20}}>
                {[
                  {label:"Name",       value:user.name},
                  {label:"University", value:researcher.university},
                  {label:"Lab",        value:researcher.lab},
                  {label:"Status",     value:"Active Researcher"},
                ].map(r=>(
                  <div key={r.label} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid #D8D4CC",fontSize:13}}>
                    <span style={{color:"#6B6B7A"}}>{r.label}</span>
                    <span style={{fontWeight:600}}>{r.value||"Not set"}</span>
                  </div>
                ))}
              </div>
            )}
            <button className="btn btn-primary" onClick={()=>{showToast("Profile claimed!","success");setStep(2);}}>Confirm & Continue →</button>
          </WindowCard>
        )}

        {step===2 && (
          <WindowCard label="IMPORT_PAPERS.SYS">
            <h3 style={{fontSize:20,marginBottom:12}}>Step 2 — Import Your Research Papers</h3>
            <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:16}}>Import papers via arXiv ID. Each paper contributes to your ARS score through citations, peer reviews, and downloads.</p>
            <div style={{display:"flex",gap:10,marginBottom:16}}>
              <input className="inp" style={{flex:1}} value={arxivId} onChange={e=>setArxivId(e.target.value)} placeholder="arXiv ID (e.g. 2303.08774)"/>
              <button className="btn btn-outline" onClick={handleImport}>Import</button>
            </div>
            {imported.length>0 && (
              <div style={{marginBottom:16}}>
                {imported.map(p=>(
                  <div key={p.id} className="archive-row" style={{marginBottom:6}}>
                    <IconPaperSmall/>
                    <div style={{flex:1,marginLeft:10}}>
                      <div className="archive-title" style={{fontSize:13}}>{p.title}</div>
                      <div className="archive-meta">arXiv:{p.id} · {p.citations} citations</div>
                    </div>
                    <span className="ftag" style={{background:"#D4EDDA",fontSize:10}}>✓ Imported</span>
                  </div>
                ))}
              </div>
            )}
            <div style={{display:"flex",gap:10}}>
              <button className="btn btn-ghost btn-sm" onClick={()=>setStep(1)}>← Back</button>
              <button className="btn btn-primary" onClick={()=>{showToast(`${imported.length} papers indexed. Generating ARS…`,"success");setStep(3);}}>
                {imported.length>0?`Continue with ${imported.length} papers →`:"Skip for Now →"}
              </button>
            </div>
          </WindowCard>
        )}

        {step===3 && (
          <WindowCard label="ARS_GENERATION.SYS" bodyClass="window-body window-body-yellow">
            <h3 style={{fontSize:20,marginBottom:12}}>Step 3 — Your ARS Score</h3>
            <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>Your ARS score is calculated from citation count, peer reviews, bounty completions, downloads, votes, and sponsor endorsements.</p>
            <div style={{textAlign:"center",padding:"24px 0",marginBottom:20}}>
              <div style={{fontSize:64,fontWeight:700,color:"#E8323C",fontFamily:"'Space Mono',monospace",lineHeight:1}}>{ars.toFixed(1)}</div>
              <div style={{fontSize:13,color:"#6B6B7A",marginTop:8}}>Your Current ARS Score</div>
            </div>
            <div style={{marginBottom:20}}>
              {[
                {label:"Bounty Eligible",    unlocked:ars>=4,  threshold:"ARS 4.0+"},
                {label:"Talent Marketplace", unlocked:ars>=5,  threshold:"ARS 5.0+"},
                {label:"Cohort Eligible",    unlocked:ars>=6.5,threshold:"ARS 6.5+"},
                {label:"Terminal Featured",  unlocked:ars>=8,  threshold:"ARS 8.0+"},
              ].map(u=>(
                <div key={u.label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #D8D4CC",fontSize:13}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{color:u.unlocked?"#15803D":"#D1D5DB",fontSize:16}}>{u.unlocked?"✓":"○"}</span>
                    <span style={{fontWeight:600,color:u.unlocked?"#1C1C27":"#9CA3AF"}}>{u.label}</span>
                  </div>
                  <span style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:"#6B6B7A"}}>{u.threshold}</span>
                </div>
              ))}
            </div>
            <div style={{display:"flex",gap:10}}>
              <button className="btn btn-ghost btn-sm" onClick={()=>setStep(2)}>← Back</button>
              <button className="btn btn-primary" onClick={()=>setStep(4)}>Go Live →</button>
            </div>
          </WindowCard>
        )}

        {step===4 && (
          <WindowCard label="PROFILE_LIVE.SYS" bodyClass="window-body window-body-blue">
            <h3 style={{fontSize:22,marginBottom:12}}>🎉 Your Profile is Live!</h3>
            <p style={{fontSize:14,color:"#6B6B7A",lineHeight:1.6,marginBottom:20}}>Your ARS-scored researcher profile is now discoverable by companies, investors, and cohort programs. Here's what to do next:</p>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              <button className="btn btn-primary" onClick={()=>setPage("bounties")}>Browse Open Bounties →</button>
              <button className="btn btn-outline" onClick={()=>setPage("talent")}>Explore Companies →</button>
              <button className="btn btn-outline" onClick={()=>setPage("cohorts")}>Apply to Builder Cohort →</button>
              <button className="btn btn-ghost btn-sm" onClick={()=>setPage("profile")}>View My Profile →</button>
            </div>
          </WindowCard>
        )}
      </div>
      <Footer setPage={setPage}/>
    </div>
  );
};

const PlaceholderPage = ({ title, description, setPage }) => (
  <div>
    <div className="page-wrap section">
      <h1 style={{fontSize:48,marginBottom:12}}>{title}</h1>
      <p style={{fontSize:17,color:"#6B6B7A",marginBottom:28}}>{description}</p>
      <button className="btn btn-outline" onClick={()=>setPage("home")}>← Back to Home</button>
    </div>
    <Footer setPage={setPage}/>
  </div>
);

// ═══════════════════════════════════════════════════════════
// APP ROOT
// ═══════════════════════════════════════════════════════════
export default function App() {
  const [page,setPage]               = useState("home");
  const [selectedLab,setSelectedLab] = useState(null);
  const [user,setUser]               = useState(null);
  const [toasts,setToasts]           = useState([]);
  const [showLogin,setShowLogin]     = useState(false);
  const [showRegister,setShowRegister] = useState(false);

  useEffect(()=>{
    initDB();
    const session=authSvc.getSession();
    if(session)setUser(session);
    const handler = e => navigate(e.detail);
    window.addEventListener("athenax-navigate", handler);
    return ()=>window.removeEventListener("athenax-navigate", handler);
  },[]);

  const showToast = (text, type="info") => {
    const id=Math.random().toString(36).slice(2,8);
    setToasts(t=>[...t,{id,text,type}]);
  };
  // wire global ref so Footer can call showToast without prop drilling
  _globalShowToast = showToast;
  const removeToast = (id) => setToasts(t=>t.filter(x=>x.id!==id));

  const handleLogout = () => { authSvc.logout(); setUser(null); showToast("Signed out.","info"); setPage("home"); };

  const navigate = (target) => {
    setPage(target);
    window.scrollTo({top:0,behavior:"smooth"});
  };

  const handleAuthClick = (action) => {
    if(action==="login")  { setShowLogin(true); return; }
    if(action==="register"){ setShowRegister(true); return; }
    if(action==="logout")  { handleLogout(); return; }
  };

  const renderPage = () => {
    if(page.startsWith("paper:")) {
      const paperId = page.replace("paper:","");
      return <PaperPage paperId={paperId} setPage={navigate} user={user} showToast={showToast}/>;
    }
    if(page.startsWith("media:")) {
      const mediaId = page.replace("media:","");
      return <MediaPage mediaId={mediaId} setPage={navigate}/>;
    }
    if(page.startsWith("launch-detail:")) {
      const launchId = page.replace("launch-detail:","");
      return <LaunchDetailPage launchId={launchId} setPage={navigate} user={user} showToast={showToast}/>;
    }
    if(page.startsWith("topics:")) {
      const topicSlug = page.replace("topics:","");
      return <TopicsPage topicSlug={topicSlug} setPage={navigate}/>;
    }
    if(page.startsWith("terminal:topic:")) {
      const topic = page.replace("terminal:topic:","");
      return <TerminalPage setPage={navigate} user={user} showToast={showToast} initialQuery={`topic: ${topic}`}/>;
    }
    switch(page){
      case "home":              return <HomePage setPage={navigate} user={user} showToast={showToast}/>;
      case "how-it-works":     return <HowItWorksPage setPage={navigate}/>;
      case "about":            return <AboutPage setPage={navigate}/>;
      case "archive":          return <ArchivePage setPage={navigate}/>;
      case "leaderboard":      return <ArchivePage setPage={navigate} initialTab="leaderboard"/>;
      case "submit-paper":     return <SubmitPaperPage setPage={navigate} user={user} showToast={showToast}/>;
      case "network":          return <NetworkPage setPage={navigate}/>;
      case "companies":        return <NetworkPage setPage={navigate}/>;
      case "labs":             return <LabsPage setPage={navigate} setSelectedLab={setSelectedLab}/>;
      case "lab-profile":      return <LabProfilePage lab={selectedLab} setPage={navigate} user={user} showToast={showToast}/>;
      case "apply-lab":        return <ApplyLabPage setPage={navigate} showToast={showToast}/>;
      case "universities":     return <UniversitiesPage setPage={navigate}/>;
      case "sponsors":         return <SponsorsPage setPage={navigate}/>;
      case "sponsor-onboarding": return <SponsorOnboardingPage setPage={navigate} user={user} showToast={showToast}/>;
      case "talent":           return <TechMarketplacePage setPage={navigate} user={user} showToast={showToast}/>;
      case "researchers":       return <ResearchersPage setPage={navigate} user={user} showToast={showToast}/>;
      case "funding":          return <FundingPage setPage={navigate}/>;
      case "bounties":         return <BountiesPage setPage={navigate} user={user} showToast={showToast}/>;
      case "post-bounty":      return <PostBountyPage setPage={navigate} user={user} showToast={showToast}/>;
      case "cohorts":          return <CohortsPage setPage={navigate}/>;
      case "launch":           return <LaunchPage setPage={navigate} user={user} showToast={showToast}/>;
      case "founders":         return <FoundersPage setPage={navigate} user={user}/>;
      case "investors":        return <InvestorsPage setPage={navigate} user={user}/>;
      case "apply-cohort":     return <ApplyCohortPage setPage={navigate} user={user} showToast={showToast}/>;
      case "terminal":          return <TerminalPage setPage={navigate} user={user} showToast={showToast}/>;
      case "business-model":   return <BusinessModelPage setPage={navigate}/>;
      case "research-graph":   return <ResearchGraphPage setPage={navigate}/>;
      case "profile":          return <ProfilePage user={user} setPage={navigate} showToast={showToast} onUserUpdate={setUser}/>;
      case "admin":            return <AdminPage user={user} setPage={navigate} showToast={showToast}/>;
      case "sponsor-dashboard": return <SponsorDashboardPage user={user} setPage={navigate} showToast={showToast}/>;
      case "researcher-onboarding": return <ResearcherOnboardingPage user={user} setPage={navigate} showToast={showToast}/>;
      case "dashboard":        return <DashboardPage user={user} setPage={navigate} showToast={showToast}/>;
      case "feed":             return <FeedPage user={user} setPage={navigate} showToast={showToast}/>;
      case "digest":           return <DigestPage setPage={navigate} user={user} showToast={showToast}/>;
      case "docs":             return <DocsHomePage setPage={navigate}/>;
      case "docs-researchers": return <DocsResearchersPage setPage={navigate}/>;
      case "docs-protocols":   return <DocsProtocolsPage setPage={navigate}/>;
      case "docs-builders":    return <DocsBuilderPage setPage={navigate}/>;
      case "docs-standards":   return <DocsStandardsPage setPage={navigate}/>;
      case "docs-governance":  return <DocsGovernancePage setPage={navigate}/>;
      case "docs-media":       return <DocsMediaPage setPage={navigate}/>;
      default: return <PlaceholderPage title={page} description="Page coming soon." setPage={navigate}/>;
    }
  };

  return (
    <>
      <GlobalStyles/>
      <div style={{minHeight:"100vh",background:"#F2EFE9"}}>
        <Navbar current={page} setPage={navigate} user={user} onAuthClick={handleAuthClick} showToast={showToast}/>
        {renderPage()}
      </div>
      <div className="toast-wrap">
        {toasts.map(t=><Toast key={t.id} msg={t} onClose={()=>removeToast(t.id)}/>)}
      </div>
      {showLogin    && <LoginModal    onClose={()=>setShowLogin(false)}    onSuccess={setUser} showToast={showToast}/>}
      {showRegister && <RegisterModal onClose={()=>setShowRegister(false)} onSuccess={setUser} showToast={showToast}/>}
    </>
  );
}
