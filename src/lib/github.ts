import "server-only";
import { cacheLife } from "next/cache";
import type { Post, RepoStats } from "./types";

type Release = { assets: { download_count: number }[] };

/**
 * Live stars and total release downloads for a public repo.
 * Cached for about an hour: pages stay static and Next refreshes the numbers in the background.
 * Without a token GitHub allows 60 requests per hour per IP; set GITHUB_TOKEN to raise that.
 */
export async function getRepoStats(repo: string): Promise<RepoStats | null> {
  "use cache";
  cacheLife("hours");
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "abdee-portfolio",
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  };
  try {
    const [repoRes, releasesRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${repo}`, { headers }),
      fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, { headers }),
    ]);
    if (!repoRes.ok) return null;
    const info = (await repoRes.json()) as { stargazers_count: number };
    const releases = releasesRes.ok ? ((await releasesRes.json()) as Release[]) : [];
    const downloads = releases.reduce((sum, r) => sum + r.assets.reduce((s, a) => s + a.download_count, 0), 0);
    return { stars: info.stargazers_count, downloads };
  } catch {
    // GitHub down or rate-limited: the badge is simply hidden until the next refresh.
    return null;
  }
}

/** Adds live GitHub numbers to posts that name a repo. Kept apart from getPosts(), which is cached far longer. */
export async function attachRepoStats(posts: Post[]): Promise<Post[]> {
  return Promise.all(posts.map(async (p) => (p.github ? { ...p, stats: await getRepoStats(p.github) } : p)));
}
