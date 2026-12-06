"use client";

import { DownloadSimple, Star } from "@phosphor-icons/react";
import type { RepoStats } from "@/lib/types";
import { useI18n } from "@/i18n/provider";

/** Live GitHub stars and downloads as two small ink pills. Renders nothing when there are no numbers. */
export function RepoStatsBadges({ stats, size = "md" }: { stats?: RepoStats | null; size?: "sm" | "md" }) {
  const { t, fmt, views } = useI18n();
  if (!stats) return null;

  const pill = `flex items-center gap-1 rounded-full bg-ink font-bold text-paper ${size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm"}`;
  const icon = size === "sm" ? "size-3" : "size-3.5";
  // A brand-new repo shows nothing rather than "0": each number appears once it is above zero.
  const items = [
    { Icon: Star, value: stats.stars, label: t.common.stars },
    { Icon: DownloadSimple, value: stats.downloads, label: t.common.downloads },
  ].filter((item) => item.value > 0);
  if (!items.length) return null;

  return (
    <>
      {items.map(({ Icon, value, label }) => (
        <span key={label} className={pill} title={fmt(label, { n: value })}>
          <Icon weight="fill" className={icon} aria-hidden />
          <span aria-hidden>{views(value)}</span>
          <span className="sr-only">{fmt(label, { n: value })}</span>
        </span>
      ))}
    </>
  );
}
