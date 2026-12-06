import { config, collection, singleton, fields } from "@keystatic/core";

// Local mode writes straight to disk while developing. Set NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO
// (e.g. "username/portfolio") on Vercel to edit through GitHub commits in production.
const githubRepo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` | undefined;

const accentOptions = [
  { label: "Pink", value: "pink" },
  { label: "Yellow", value: "yellow" },
  { label: "Lime", value: "lime" },
  { label: "Orange", value: "orange" },
  { label: "Blue", value: "blue" },
  { label: "Purple", value: "purple" },
] as const;

export default config({
  storage: githubRepo ? { kind: "github", repo: githubRepo } : { kind: "local" },
  ui: { brand: { name: "Portfolio admin" } },
  collections: {
    posts: collection({
      label: "Posts",
      slugField: "title",
      path: "content/posts/*",
      format: "yaml",
      columns: ["title", "category", "date"],
      schema: {
        title: fields.slug({ name: { label: "Judul (Indonesia)" } }),
        titleEn: fields.text({ label: "Title (English)", description: "Kosongkan untuk memakai judul Indonesia." }),
        category: fields.select({
          label: "Kategori",
          options: [
            { label: "Design", value: "design" },
            { label: "Fotografi", value: "fotografi" },
            { label: "Code", value: "code" },
          ],
          defaultValue: "design",
        }),
        date: fields.date({ label: "Tanggal", defaultValue: { kind: "today" }, validation: { isRequired: true } }),
        featured: fields.checkbox({ label: "Pin di atas", defaultValue: false }),
        views: fields.integer({ label: "Views (untuk konten TikTok, kosongkan kalau tidak ada)" }),
        source: fields.url({ label: "Link postingan asli (TikTok/IG)" }),
        accent: fields.select({ label: "Warna aksen", options: accentOptions, defaultValue: "pink" }),
        ratio: fields.select({
          label: "Rasio slide",
          options: [
            { label: "4:5 (feed IG)", value: "4/5" },
            { label: "1:1", value: "1/1" },
            { label: "9:16 (story/TikTok)", value: "9/16" },
            { label: "16:9 (landscape)", value: "16/9" },
            { label: "2:3 (foto portrait)", value: "2/3" },
            { label: "3:2 (foto landscape)", value: "3/2" },
          ],
          defaultValue: "4/5",
        }),
        fit: fields.select({
          label: "Tampilan slide",
          description: "Pilih 'Utuh' untuk screenshot aplikasi/website supaya tidak terpotong.",
          options: [
            { label: "Isi frame (boleh terpotong)", value: "cover" },
            { label: "Utuh (latar hitam di sisa ruang)", value: "contain" },
          ],
          defaultValue: "cover",
        }),
        cover: fields.image({
          label: "Cover (thumbnail grid)",
          directory: "public/posts",
          publicPath: "/posts/",
          validation: { isRequired: true },
        }),
        slides: fields.array(
          fields.object({
            image: fields.image({
              label: "Gambar",
              directory: "public/posts",
              publicPath: "/posts/",
              validation: { isRequired: true },
            }),
            alt: fields.text({ label: "Alt text (Indonesia)", validation: { isRequired: true } }),
            altEn: fields.text({ label: "Alt text (English)", description: "Kosongkan untuk memakai versi Indonesia." }),
            caption: fields.text({ label: "Caption slide (opsional)" }),
          }),
          {
            label: "Slides",
            itemLabel: (props) => props.fields.alt.value || "Slide",
            validation: { length: { min: 1 } },
          },
        ),
        caption: fields.text({ label: "Caption (Indonesia)", multiline: true }),
        captionEn: fields.text({
          label: "Caption (English)",
          multiline: true,
          description: "Kosongkan untuk memakai caption Indonesia.",
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value,
        }),
        stack: fields.array(fields.text({ label: "Tool / tech" }), {
          label: "Tools & stack",
          itemLabel: (props) => props.value,
        }),
        links: fields.object(
          {
            live: fields.url({ label: "Live / demo URL" }),
            repo: fields.url({ label: "Repo URL" }),
          },
          { label: "Link (untuk post code)" },
        ),
        github: fields.text({
          label: "Statistik GitHub (owner/repo)",
          description: "Contoh: abdeealfarizi/abra. Star dan jumlah unduhan diambil live dari GitHub. Kosongkan kalau tidak perlu.",
        }),
        caseStudy: fields.object(
          {
            role: fields.text({ label: "Peran (Indonesia)" }),
            roleEn: fields.text({ label: "Role (English)" }),
            period: fields.text({ label: "Waktu (Indonesia)", description: "Contoh: Nov 2026 – sekarang" }),
            periodEn: fields.text({ label: "Timeline (English)" }),
            goal: fields.text({ label: "Tujuan / masalah (Indonesia)", multiline: true }),
            goalEn: fields.text({ label: "Goal / problem (English)", multiline: true }),
            process: fields.text({ label: "Proses (Indonesia)", multiline: true }),
            processEn: fields.text({ label: "Process (English)", multiline: true }),
            outcome: fields.text({ label: "Hasil (Indonesia)", multiline: true }),
            outcomeEn: fields.text({ label: "Outcome (English)", multiline: true }),
          },
          { label: "Studi kasus (opsional)", description: "Tampil di halaman post. Kosongkan semua kalau tidak perlu." },
        ),
      },
    }),
  },
  singletons: {
    resume: singleton({
      label: "Pengalaman & Layanan",
      path: "content/resume",
      format: "yaml",
      schema: {
        entries: fields.array(
          fields.object({
            kind: fields.select({
              label: "Jenis",
              options: [
                { label: "Pengalaman", value: "experience" },
                { label: "Pendidikan", value: "education" },
                { label: "Proyek", value: "project" },
                { label: "Sertifikasi", value: "certification" },
              ],
              defaultValue: "experience",
            }),
            title: fields.text({ label: "Posisi / gelar (Indonesia)", validation: { isRequired: true } }),
            titleEn: fields.text({ label: "Role / degree (English)" }),
            org: fields.text({ label: "Tempat / organisasi" }),
            period: fields.text({ label: "Periode (Indonesia)" }),
            periodEn: fields.text({ label: "Period (English)" }),
            points: fields.text({ label: "Poin (Indonesia), satu per baris", multiline: true }),
            pointsEn: fields.text({ label: "Points (English), one per line", multiline: true }),
          }),
          { label: "Riwayat", itemLabel: (props) => `${props.fields.title.value} · ${props.fields.org.value}` },
        ),
        services: fields.array(
          fields.object({
            title: fields.text({ label: "Layanan (Indonesia)", validation: { isRequired: true } }),
            titleEn: fields.text({ label: "Service (English)" }),
            text: fields.text({ label: "Penjelasan (Indonesia)", multiline: true }),
            textEn: fields.text({ label: "Description (English)", multiline: true }),
          }),
          { label: "Layanan", itemLabel: (props) => props.fields.title.value },
        ),
      },
    }),

    profile: singleton({
      label: "Profil",
      path: "content/profile",
      format: "yaml",
      schema: {
        name: fields.text({ label: "Nama", validation: { isRequired: true } }),
        handle: fields.text({ label: "Nama pendek (logo di header)" }),
        role: fields.text({ label: "Role singkat (Indonesia)" }),
        roleEn: fields.text({ label: "Short role (English)" }),
        avatar: fields.image({ label: "Avatar", directory: "public/profile", publicPath: "/profile/" }),
        bio: fields.text({ label: "Bio (Indonesia)", multiline: true }),
        bioEn: fields.text({ label: "Bio (English)", multiline: true }),
        location: fields.text({ label: "Lokasi" }),
        email: fields.text({ label: "Email" }),
        available: fields.checkbox({ label: "Open for work", defaultValue: true }),
        skills: fields.array(fields.text({ label: "Skill" }), {
          label: "Skills (Indonesia)",
          itemLabel: (props) => props.value,
        }),
        skillsEn: fields.array(fields.text({ label: "Skill" }), {
          label: "Skills (English)",
          description: "Kosongkan untuk memakai daftar Indonesia.",
          itemLabel: (props) => props.value,
        }),
        socials: fields.array(
          fields.object({
            platform: fields.select({
              label: "Platform",
              options: [
                { label: "Instagram", value: "instagram" },
                { label: "TikTok", value: "tiktok" },
                { label: "Behance", value: "behance" },
                { label: "Dribbble", value: "dribbble" },
                { label: "GitHub", value: "github" },
                { label: "LinkedIn", value: "linkedin" },
              ],
              defaultValue: "instagram",
            }),
            url: fields.url({ label: "URL", validation: { isRequired: true } }),
          }),
          { label: "Sosial media", itemLabel: (props) => props.fields.platform.value },
        ),
      },
    }),
  },
});
