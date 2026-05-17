export type ProjectStatus = "live" | "beta" | "soon";

export interface ProjectItem {
  name: string;
  status: ProjectStatus;
  tag: string;
  desc: string;
  stack: string[];
  href: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    name: "orchestra",
    status: "live",
    tag: "OSS · 2025",
    desc: "A small Go library for declarative service composition — wire HTTP, gRPC, and event handlers with one graceful-shutdown contract.",
    stack: ["Go", "gRPC", "OpenTelemetry"],
    href: "#",
  },
  {
    name: "ledger-kit",
    status: "live",
    tag: "OSS · 2024",
    desc: "Double-entry ledger primitives extracted from production fintech work. Idempotent writes, deterministic replay, exhaustive property tests.",
    stack: ["Go", "Postgres", "CQRS"],
    href: "#",
  },
  {
    name: "k8s-reaper",
    status: "beta",
    tag: "Tool · 2024",
    desc: "Operator that watches stale workloads across namespaces and enforces ownership via labels — pays for itself in cluster cost the first week.",
    stack: ["Go", "Kubernetes", "Helm"],
    href: "#",
  },
  {
    name: "edge-cache",
    status: "live",
    tag: "Internal · 2023",
    desc: "CDN-aware caching middleware with single-flight de-dup. Cut origin RPS by ~70% on hot product pages without invalidation surprises.",
    stack: ["Go", "Redis", "CloudFront"],
    href: "#",
  },
  {
    name: "goldpath",
    status: "soon",
    tag: "Drafting",
    desc: "A pragmatic playbook for Go service architecture in LATAM startups — patterns, anti-patterns, and the things nobody writes down.",
    stack: ["Writing", "Go", "DDD"],
    href: "#",
  },
  {
    name: "topology.dev",
    status: "soon",
    tag: "Concept",
    desc: "Visual editor for event-driven systems — sketch consumers, producers, and queues; export to Terraform and a runnable Compose stack.",
    stack: ["Go", "React", "Terraform"],
    href: "#",
  },
];
