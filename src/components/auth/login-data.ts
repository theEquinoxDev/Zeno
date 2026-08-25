export type PastCommit = {
  hash: string;
  time: string;
  message: string;
  gap?: boolean;
};

export type FutureCommit = {
  hash: string;
  time: string;
  message: string;
  head?: boolean;
};

export const past: PastCommit[] = [
  { hash: "f3a8c", time: "3yr ago",   message: "started learning to code" },
  { hash: "2d1e9", time: "2yr ago",   message: "first project shipped" },
  { hash: "a7f2b", time: "6mo ago",   message: "landed first job" },
  { hash: "9c3d1", time: "last week", message: "opened PR. froze.", gap: true },
];

export const future: FutureCommit[] = [
  { hash: "HEAD", time: "now",        message: "navigating real code", head: true },
  { hash: "···",  time: "soon",       message: "first OSS PR merged" },
  { hash: "···",  time: "later",      message: "senior-level reviews" },
  { hash: "···",  time: "way later",  message: "getting paid to do this." },
];
