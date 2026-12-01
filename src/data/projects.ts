export type ProjectStatus = "live" | "beta" | "building" | "soon";

export interface ProjectItem {
  name: string;
  status: ProjectStatus;
  tag: string;
  desc: string;
  stack: string[];
  /** Public URL. Omit for projects with nothing public to link to yet. */
  href?: string;
  /** Text shown for the link, e.g. the domain. */
  linkLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    name: "encargado",
    status: "live",
    tag: "Product · 2026",
    desc: "An AI assistant that runs a restaurant's WhatsApp: answers from the restaurant's own menu and hours, takes orders only after the customer confirms, sends the payment link, and hands off to staff on WhatsApp, Slack or Discord when a person is needed.",
    stack: ["Go", "Claude", "WhatsApp API", "React", "Postgres"],
    href: "https://encargadoai.com",
    linkLabel: "encargadoai.com",
  },
  {
    name: "kuenta",
    status: "live",
    tag: "Product · 2026",
    desc: "Point of sale for restaurants in Colombia — cashier, kitchen display, delivery and DIAN e-invoicing. Runs on a local edge box so the restaurant keeps selling when the internet drops, then syncs to the cloud when it's back.",
    stack: ["Go", "Next.js", "Postgres", "Edge sync", "DIAN"],
    href: "https://kuentapos.com",
    linkLabel: "kuentapos.com",
  },
  {
    name: "video-studio",
    status: "building",
    tag: "Internal tool · 2026",
    desc: "A content pipeline for short-form video on Instagram, Facebook and TikTok: ingests a brand's clips, tags moments with Claude, tracks consent for who appears on camera, and renders branded reels with captions from a JSON timeline.",
    stack: ["Go", "Remotion", "Claude", "whisper.cpp", "Cloudflare R2"],
  },
];
