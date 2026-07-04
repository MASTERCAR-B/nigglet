export type Service = {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  includes: string[];
  note: string;
};

export type Package = {
  slug: string;
  title: string;
  price: string;
  cadence?: string;
  label?: string;
  bestFor: string;
  features: { title: string; description: string }[];
  note: string;
  cta: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: "Koncept" | "Demo" | "Kundprojekt";
  summary: string;
  problem: string;
  goal: string;
  direction: string;
  features: string[];
  palette: [string, string, string];
  liveUrl: string;
  repoUrl?: string;
  client: string;
};
