export interface ExperienceItem {
  company: string;
  role: string;
  industry: string;
  when: string;
  duration: string;
  stack: string[];
  achievement: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Attention",
    role: "Senior Software Engineer",
    industry: "AI",
    when: "2024 — Now",
    duration: "~2 yrs",
    stack: ["Go", "AWS", "Kubernetes", "gRPC", "Postgres", "Kafka"],
    achievement:
      'Designed and shipped event-driven services that turn live sales calls into structured signal — cut analysis latency from minutes to <span class="num">~3s</span> and let revenue teams act on conversations as they happen.',
  },
  {
    company: "Clubhub AI",
    role: "Senior Backend Engineer",
    industry: "Hospitality",
    when: "2023 — 2024",
    duration: "1.4 yrs",
    stack: ["Go", "AWS Lambda", "DynamoDB", "EventBridge", "Terraform"],
    achievement:
      'Led the migration from a monolith to bounded-context microservices using DDD; the platform absorbed a <span class="num">4×</span> traffic surge in peak season without a single incident.',
  },
  {
    company: "Treinta",
    role: "Backend Engineer",
    industry: "Fintech",
    when: "2021 — 2023",
    duration: "1.8 yrs",
    stack: ["Go", "gRPC", "PostgreSQL", "Redis", "GCP", "Pub/Sub"],
    achievement:
      'Built the ledger and reconciliation engine processing <span class="num">$30M+</span> monthly across LATAM SMBs — designed for idempotency, audit, and zero-loss replay from day one.',
  },
  {
    company: "Payvalida",
    role: "Software Engineer",
    industry: "Fintech",
    when: "2019 — 2021",
    duration: "2.1 yrs",
    stack: ["Go", "Node.js", "MySQL", "Docker", "AWS"],
    achievement:
      'Owned the payment gateway integration layer across <span class="num">12+</span> LATAM PSPs; reduced settlement failures by <span class="num">40%</span> through smarter retry topology and dead-letter triage.',
  },
];
