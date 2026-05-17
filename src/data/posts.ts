export interface PostItem {
  date: string;
  title: string;
  read: string;
  cat: string;
}

export const POSTS: PostItem[] = [
  {
    date: "04 / 18 / 26",
    title: "The quiet cost of context-switching in microservices",
    read: "8 min read",
    cat: "Architecture",
  },
  {
    date: "02 / 27 / 26",
    title: "Idempotency keys, but actually correct: a fintech postmortem",
    read: "12 min read",
    cat: "Go",
  },
  {
    date: "01 / 09 / 26",
    title: "Why I stopped reaching for Kafka first",
    read: "6 min read",
    cat: "Architecture",
  },
  {
    date: "11 / 14 / 25",
    title: "A pragmatic guide to graceful shutdown in Go",
    read: "9 min read",
    cat: "Go",
  },
  {
    date: "10 / 02 / 25",
    title: "Multi-region without the buzzwords: what actually breaks",
    read: "14 min read",
    cat: "Cloud",
  },
];
