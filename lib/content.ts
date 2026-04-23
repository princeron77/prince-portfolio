// ───────────────────────────────────────────────────────────────────
// EDIT ANYTHING HERE. No component files need to be touched.
// ───────────────────────────────────────────────────────────────────

export const profile = {
  name: "Prince Gola",
  initials: "PG",
  role: "Senior Software Engineer",
  discipline: "Backend & Distributed Systems",
  tagline:
    "Senior Software Engineer building scalable backend systems that reduce cost, improve performance, and operate reliably at enterprise scale.",
  status: {
    active: true,
    label: "senior engineer @ Simpplr · open to senior roles",
  },
  email: "agola65@gmail.com",
  phone: "+91 81716 25825",
  linkedin: "https://www.linkedin.com/in/princegola77/",
  github: "https://github.com/princeron77",
  medium: "https://medium.com/@princegola",
};

export const hero = {
  eyebrow: "senior software engineer // backend & distributed systems",
  headline: [
    "Building scalable backend",
    "systems for enterprise",
    "platforms.",
  ],
  subtext:
    "I design and ship distributed systems that handle real-world scale — delivering 70% performance gains, 50% infrastructure cost reduction, and platforms serving 100K+ users across 300+ enterprises.",
  stats: [
    { value: "5.5+", label: "years" },
    { value: "100K+", label: "MAU" },
    { value: "300+", label: "enterprises" },
    { value: "200K", label: "RPM sustained" },
    { value: "50%", label: "cost ↓" },
    { value: "70%", label: "perf ↑" },
  ],
};

export const about = [
  "I build backend systems where correctness, cost, and scale all matter at the same time.",
  "My work sits at the intersection of distributed systems, identity, and cloud infrastructure — the kind of platforms enterprises run their business on.",
  "For 3+ years I've owned features on a US-headquartered SaaS platform serving 300+ global enterprises across US, EMEA, and APAC — cutting infra cost by 50%, improving performance by 70%, and keeping 100K+ users online 24/7.",
  "I've shipped enterprise SSO across 5+ identity providers, migrated caching tiers running at 200K RPM, and architected shared services adopted by 60% of our microservices.",
  "Senior isn't a title to me — it's how you think about trade-offs.",
];

export type CaseStudy = {
  index: string;
  title: string;
  problem: string;
  built: string;
  stack: string[];
  outcome: string;
  highlight: string;
};

export const work: CaseStudy[] = [
  {
    index: "01",
    title: "Enterprise SSO & Auto-Provisioning",
    problem:
      "Enterprise customers across 5+ identity providers (Google, Azure AD, Okta, UKG Pro, OneLogin) required SAML-based SSO with real-time user provisioning — a hard prerequisite for every enterprise contract.",
    built:
      "Architected a multi-tenant SSO + SLO system using SAML with automated real-time provisioning; designed a reusable provisioning layer that absorbs new HRIS connectors without custom integration work.",
    stack: ["Node.js", "TypeScript", "SAML", "OAuth 2.0", "AWS", "PostgreSQL"],
    outcome:
      "Deployed across 100K+ monthly active users; eliminated custom engineering work for every new HRIS connector (Merge.dev, Workday, OneLogin).",
    highlight: "100K+ MAU",
  },
  {
    index: "02",
    title: "Caching Migration — 50% Infra Cost ↓",
    problem:
      "AWS ElastiCache was expensive, over-provisioned, and straining under 200K RPM of cache traffic — the single largest line item on the infra bill.",
    built:
      "Led migration from AWS ElastiCache to Redis Cloud with connection pooling, key-space partitioning, and tuned TTLs; retired legacy nodes with zero downtime.",
    stack: ["Redis Cloud", "Node.js", "Terraform", "AWS"],
    outcome:
      "50% infrastructure cost reduction, improved cache throughput and reliability at 200K RPM sustained load.",
    highlight: "−50% cost",
  },
  {
    index: "03",
    title: "Signed URL Delivery — 70% Faster Content",
    problem:
      "Content delivery latency was hurting UX for 300+ enterprise customers spread across US, EMEA, and APAC.",
    built:
      "Engineered signed URL delivery via ImageKit + CloudFront, with edge-cached transforms and tenant-scoped access policies.",
    stack: ["AWS CloudFront", "ImageKit", "S3", "Node.js"],
    outcome:
      "70% improvement in content delivery performance; measurably lower latency across all three regions.",
    highlight: "+70% perf",
  },
  {
    index: "04",
    title: "Elasticsearch p99 Latency — 1s → 300ms",
    problem:
      "People-listing and search endpoints were degrading as customer data grew; p99 latency breached 1 second, threatening enterprise SLA commitments.",
    built:
      "Rewrote Elasticsearch queries with scan-based traversal and optimized composite indexing; tuned the hot path for high-cardinality tenant data.",
    stack: ["Elasticsearch", "Node.js", "PostgreSQL"],
    outcome:
      "p99 latency dropped from 1s → 300ms — a 70% reduction. SLA buffer restored across 100K+ users.",
    highlight: "1s → 300ms",
  },
  {
    index: "05",
    title: "Centralized File-Handling Service",
    problem:
      "Multiple microservices (Content, Identity, Account) implemented their own file handling — duplicated logic, inconsistent access control, redundant DB load.",
    built:
      "Architected a centralized file-handling service with async processing, change-data-capture-driven sync, and tenant-scoped access; exposed as an internal shared service.",
    stack: ["BullMQ", "Redis Cloud", "Debezium", "Node.js", "AWS S3"],
    outcome:
      "Adopted by 60% of microservices; eliminated redundant DB load and consolidated file logic platform-wide.",
    highlight: "60% adoption",
  },
];

export type Role = {
  title: string;
  company: string;
  meta: string;
  period: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    title: "Senior Software Engineer",
    company: "Simpplr Inc.",
    meta: "US SaaS product company · Redwood City, CA",
    period: "Oct 2025 — Present",
    bullets: [
      "Engineered signed URL delivery via ImageKit & CloudFront, boosting performance by 70% for 300+ enterprise customers.",
      "Led migration from AWS ElastiCache to Redis Cloud — cut infra cost by 50% and improved throughput at 200K RPM.",
      "Reduced p99 API latency from 1s → 300ms on people-listing and search via Elasticsearch query rewrite and composite indexing.",
      "Architected a centralized file-handling service adopted by 60% of microservices using BullMQ, Redis Cloud, and Debezium.",
      "Maintained 24/7 platform availability with SLA-bound incident resolution; mentored junior engineers on HLD/LLD and system design.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Simpplr Inc.",
    meta: "US SaaS product company · Redwood City, CA",
    period: "Aug 2022 — Sep 2025",
    bullets: [
      "Architected enterprise-grade SSO & SLO using SAML with real-time provisioning across 5+ IdPs (Google, Azure AD, Okta, UKG Pro, OneLogin) for 100K+ MAU.",
      "Shipped production integrations with Merge.dev, Workday, and OneLogin; built a reusable provisioning layer that eliminated custom work per HRIS connector.",
      "Collaborated with US-based product, design, and engineering teams across time zones on enterprise SaaS features.",
      "Prototyped AI-powered visual search using AWS Rekognition at an internal hackathon.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Successive Technologies",
    meta: "Noida, India",
    period: "Oct 2020 — Aug 2022",
    bullets: [
      "Built a Dynamic Discount Engine adopted by 100+ vendors on Marketcube — enabled real-time storefront customization on top of Shopify-integrated workflows.",
      "Shipped core platform modules: Product Filters, Dynamic Page Content, Customer Authentication — reducing seller onboarding friction.",
      "Designed microservices architecture with Node.js and GraphQL, improving inter-service reliability and reducing API overhead.",
    ],
  },
];

export const skills = [
  { group: "Backend", items: ["Node.js", "TypeScript", "REST APIs"] },
  { group: "Cloud", items: ["AWS", "Terraform", "Docker", "CI/CD"] },
  { group: "Data", items: ["PostgreSQL", "Redis", "Elasticsearch"] },
  {
    group: "Architecture",
    items: [
      "Microservices",
      "Distributed Systems",
      "Event-Driven",
      "System Design",
    ],
  },
  { group: "Messaging", items: ["Kafka", "BullMQ", "Debezium"] },
  { group: "Identity", items: ["SAML", "OAuth 2.0", "SSO/SLO", "IAM"] },
];

export const education = {
  degree: "B.Tech, Information Technology",
  school: "Dr. A.P.J. Abdul Kalam Technical University",
  period: "2016 — 2020",
};

export const recognition = [
  {
    title: "Act with Urgency Award",
    org: "Simpplr",
    note: "For delivering critical platform features under tight deadlines.",
  },
  {
    title: "Appreciation Award — Brilliant Performance",
    org: "Simpplr",
    note: "For outstanding engineering contributions.",
  },
  {
    title: "Decoding the Git Magic",
    org: "Medium",
    note: "Published technical deep dive into Git internals and version control.",
  },
];
