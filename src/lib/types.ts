export type Category = "design" | "fotografi" | "code";
export type Accent = "pink" | "yellow" | "lime" | "orange" | "blue" | "purple";

export type Slide = {
  image: string;
  alt: string;
  caption: string;
};

export type Post = {
  slug: string;
  title: string;
  category: Category;
  date: string;
  featured: boolean;
  /** TikTok/IG views, null when not tracked. */
  views: number | null;
  /** Link to the original post (TikTok/IG). */
  source: string | null;
  accent: Accent;
  /** "4/5", "1/1", "9/16", "16/9", "2/3" or "3/2" */
  ratio: string;
  /** "cover" fills the frame (may crop); "contain" shows the whole image, e.g. UI screenshots. */
  fit: "cover" | "contain";
  cover: string;
  slides: Slide[];
  caption: string;
  tags: string[];
  stack: string[];
  links: { live: string | null; repo: string | null };
  /** "owner/repo" whose live GitHub stars and downloads are shown, or null. */
  github: string | null;
  /** Filled in by attachRepoStats(); null when GitHub could not be reached. */
  stats?: RepoStats | null;
  /** Role, timeline and goal → process → outcome, or null when not written. */
  caseStudy: CaseStudy | null;
};

export type CaseStudy = { role: string; period: string; goal: string; process: string; outcome: string };

export type ResumeKind = "experience" | "education" | "project" | "certification";
export type ResumeEntry = { kind: ResumeKind; title: string; org: string; period: string; points: string[] };
export type Service = { title: string; text: string };
export type Resume = { entries: ResumeEntry[]; services: Service[] };

export type RepoStats = { stars: number; downloads: number };

export type Social = { platform: string; url: string };

export type Profile = {
  name: string;
  handle: string;
  role: string;
  avatar: string | null;
  bio: string;
  location: string;
  email: string;
  available: boolean;
  skills: string[];
  socials: Social[];
};
