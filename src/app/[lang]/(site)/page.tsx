import type { Metadata } from "next";
import { getPosts, getProfile, getResume } from "@/lib/content";
import { attachRepoStats } from "@/lib/github";
import { siteUrl } from "@/lib/site";
import type { Profile, Resume } from "@/lib/types";
import { localeHref, type Locale } from "@/i18n/config";
import { alternatesFor } from "@/i18n/seo";
import { getI18n } from "@/i18n/server";
import { ProfileHeader } from "@/components/home/ProfileHeader";
import { PostGrid } from "@/components/home/PostGrid";
import { Marquee } from "@/components/ui/Marquee";

export async function generateMetadata(): Promise<Metadata> {
  const { lang } = await getI18n();
  return { alternates: alternatesFor(lang, "/") };
}

/** schema.org Person, so search engines can show who this site is about. */
function personJsonLd(lang: Locale, profile: Profile, resume: Resume) {
  const base = siteUrl();
  const school = resume.entries.find((e) => e.kind === "education")?.org;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: "Abdee Raja Alfarizi",
    jobTitle: profile.role,
    description: profile.bio,
    url: `${base}${localeHref(lang, "/")}`,
    ...(profile.avatar ? { image: `${base}${profile.avatar}` } : {}),
    sameAs: profile.socials.map((s) => s.url),
    knowsAbout: profile.skills,
    ...(school ? { alumniOf: { "@type": "CollegeOrUniversity", name: school } } : {}),
  };
}

export default async function HomePage() {
  const { lang, t } = await getI18n();
  const [profile, posts, resume] = await Promise.all([
    getProfile(lang),
    getPosts(lang).then(attachRepoStats),
    getResume(lang),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        // Escaping "<" keeps the JSON from closing the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(lang, profile, resume)).replace(/</g, "\\u003c") }}
      />
      <ProfileHeader profile={profile} posts={posts} />
      {profile.skills.length > 0 && <Marquee items={profile.skills} label={t.a11y.skills} />}
      <PostGrid posts={posts} />
    </>
  );
}
