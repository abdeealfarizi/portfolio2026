import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, DownloadSimple, EnvelopeSimple } from "@phosphor-icons/react/ssr";
import { getProfile, getResume } from "@/lib/content";
import type { Accent, ResumeKind } from "@/lib/types";
import { cvFile, fmt, languageNames, locales } from "@/i18n/config";
import { alternatesFor } from "@/i18n/seo";
import { getI18n } from "@/i18n/server";
import { Sticker } from "@/components/ui/Sticker";
import { BrutalButton } from "@/components/ui/BrutalButton";
import { socialIcons, socialNames } from "@/components/ui/socialIcons";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getI18n();
  return { title: t.meta.aboutTitle, alternates: alternatesFor(lang, "/about") };
}

const chipColors: Accent[] = ["pink", "yellow", "lime", "orange", "purple"];
const serviceColors = ["bg-pink", "bg-yellow", "bg-lime", "bg-orange"];
// Timeline groups, in reading order.
const resumeOrder: ResumeKind[] = ["experience", "project", "education", "certification"];

export default async function AboutPage() {
  const { lang, t } = await getI18n();
  const [profile, resume] = await Promise.all([getProfile(lang), getResume(lang)]);
  const otherLang = locales.find((l) => l !== lang) ?? lang;
  const groups = resumeOrder
    .map((kind) => ({ kind, entries: resume.entries.filter((e) => e.kind === kind) }))
    .filter((g) => g.entries.length > 0);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 py-12 sm:py-16">
      <section className="grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-col gap-5">
          <Sticker color="lime" tilt={-3} className="w-fit">
            {t.about.greeting}
          </Sticker>
          <h1 className="font-display text-4xl font-black uppercase leading-[0.95] text-balance sm:text-6xl">
            {fmt(t.about.intro, { name: profile.name })} <span className="bg-pink px-2">{profile.role}</span>
          </h1>
          {profile.bio && <p className="max-w-2xl text-lg text-pretty">{profile.bio}</p>}
        </div>
        {profile.avatar && (
          <div className="brutal relative mx-auto aspect-square w-56 rotate-3 overflow-hidden bg-yellow shadow-brutal-lg sm:w-72">
            <Image src={profile.avatar} alt={fmt(t.home.profilePhoto, { name: profile.name })} fill sizes="288px" className="object-cover" />
          </div>
        )}
      </section>

      <section aria-labelledby="focus-title" className="flex flex-col gap-5">
        <h2 id="focus-title" className="font-display text-2xl font-black uppercase sm:text-3xl">
          {t.about.focusTitle}
        </h2>
        <div className="grid gap-5 md:grid-cols-[3fr_2fr]">
          <article className="brutal flex flex-col gap-3 bg-orange p-6 sm:p-8">
            <Sticker color="paper" tilt={-3} className="w-fit">
              {t.about.mainFocus}
            </Sticker>
            <h3 className="font-display text-xl font-black uppercase sm:text-2xl">{t.about.designTitle}</h3>
            <p className="text-lg text-pretty">{t.about.designText}</p>
          </article>
          <article className="brutal flex flex-col gap-3 bg-paper p-6 sm:p-8">
            <Sticker color="lime" tilt={2} className="w-fit">
              {t.about.partTime}
            </Sticker>
            <h3 className="font-display text-xl font-black uppercase sm:text-2xl">{t.about.coderTitle}</h3>
            <p className="text-lg text-pretty">{t.about.coderText}</p>
          </article>
        </div>
      </section>

      {resume.services.length > 0 && (
        <section aria-labelledby="services-title" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="services-title" className="font-display text-2xl font-black uppercase sm:text-3xl">
              {t.about.servicesTitle}
            </h2>
            <a href="#contact" className="inline-flex items-center gap-1.5 font-bold underline decoration-[3px] underline-offset-4 hover:decoration-pink">
              {t.about.servicesCta}
              <ArrowDown weight="bold" className="size-4" aria-hidden />
            </a>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {resume.services.map((s, i) => (
              <li key={s.title} className={`brutal flex flex-col gap-2 p-6 ${serviceColors[i % serviceColors.length]}`}>
                <h3 className="font-display text-lg font-black uppercase">{s.title}</h3>
                <p className="text-pretty">{s.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {groups.length > 0 && (
        <section aria-labelledby="resume-title" className="flex flex-col gap-6">
          <h2 id="resume-title" className="font-display text-2xl font-black uppercase sm:text-3xl">
            {t.about.resumeTitle}
          </h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {groups.map(({ kind, entries }) => (
              <div key={kind} className="flex flex-col gap-4">
                <h3 className="w-fit rounded-full bg-ink px-3 py-1 text-sm font-bold uppercase tracking-widest text-paper">
                  {t.about.resumeKinds[kind]}
                </h3>
                <ol className="flex flex-col gap-4 border-l-[3px] border-ink pl-5">
                  {entries.map((e) => (
                    <li key={`${e.title}-${e.org}`} className="relative flex flex-col gap-2">
                      {/* Timeline dot on the vertical line */}
                      <span className="absolute -left-[31px] top-1.5 size-4 rounded-full border-[3px] border-ink bg-lime" aria-hidden />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <p className="font-display text-base font-black uppercase leading-snug">{e.title}</p>
                        {e.period && <p className="text-sm font-bold opacity-70">{e.period}</p>}
                      </div>
                      {e.org && <p className="font-bold">{e.org}</p>}
                      {e.points.length > 0 && (
                        <ul className="flex list-disc flex-col gap-1 pl-5 text-pretty marker:text-pink">
                          {e.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      )}

      {profile.skills.length > 0 && (
        <section aria-labelledby="skills-title" className="flex flex-col gap-5">
          <h2 id="skills-title" className="font-display text-2xl font-black uppercase sm:text-3xl">
            {t.about.skillsTitle}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {profile.skills.map((skill, i) => (
              <li key={skill}>
                <Sticker color={chipColors[i % chipColors.length]} tilt={i % 2 ? 2 : -2} className="px-4 py-2 text-base">
                  {skill}
                </Sticker>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="brutal flex scroll-mt-24 flex-col gap-6 bg-blue p-6 text-white sm:p-10"
      >
        <h2 id="contact-title" className="font-display text-2xl font-black uppercase sm:text-4xl">
          {t.about.contactTitle}
        </h2>
        <p className="max-w-xl text-lg">{t.about.contactText}</p>
        <div className="flex flex-wrap gap-3">
          {profile.email && (
            <BrutalButton href={`mailto:${profile.email}`} color="yellow" size="lg" className="max-w-full text-sm sm:text-lg">
              <EnvelopeSimple weight="bold" className="size-5 shrink-0" aria-hidden />
              <span className="truncate">{profile.email}</span>
            </BrutalButton>
          )}
          <BrutalButton href={cvFile[lang]} download color="lime" size="lg">
            <DownloadSimple weight="bold" className="size-5" aria-hidden />
            {t.cv.download}
          </BrutalButton>
          {profile.socials.map((s) => {
            const IconCmp = socialIcons[s.platform] ?? ArrowUpRight;
            return (
              <BrutalButton key={s.url} href={s.url} external color="paper" size="lg">
                <IconCmp weight="bold" className="size-6" aria-hidden />
                {socialNames[s.platform] ?? s.platform}
              </BrutalButton>
            );
          })}
        </div>
        {/* The CV also exists in the other language, for visitors who need it. */}
        <a href={cvFile[otherLang]} download className="w-fit font-bold underline decoration-2 underline-offset-4">
          {fmt(t.cv.alsoIn, { language: languageNames[otherLang] })}
        </a>
      </section>
    </div>
  );
}
