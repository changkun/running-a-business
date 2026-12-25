// What this book tells bookkit, the engine in a checkout beside this repository
// (../bookkit; its README documents every key). The structure of each edition is
// <lang>/book.yml; this file holds the rest.

import { existsSync } from "node:fs";
import { defineBook } from "bookkit/config.ts";
import { footerAuthor, frameInContents, head, kinds, lines, photos, volumes } from "./src/hooks.ts";

// A chapter's number carries the name of its kind ("原理 3"), see kinds in src/hooks.ts. The
// figures and tables of a chapter show the number alone.
const bare = (n: string) => n.replace(/^\D+ /, "");

export default defineBook({
  bookkit: "716ef7d1ad06ba473e1a6e6ace50d7f9c2fdae01",
  // The Chinese edition is the original; the English one is built once it has a book.yml.
  editions: existsSync(new URL("./en/book.yml", import.meta.url)) ? ["zh", "en"] : ["zh"],
  original: "zh",
  cover: "src/cover.ts",
  css: ["src/styles/book-extra.css"],
  // The subtitle on the preview image keeps to one line, as on the landing page.
  ogCss: { en: ".bc-sub { max-width: none; white-space: nowrap; }" },
  titleNumber: true,
  math: { mark: 24 },
  tables: { keep: 8 },
  i18n: {
    zh: {
      chapter: (n: string) => n,
      chapterShort: (n: string) => n,
      section: (n: string) => `${n} 节`,
      figure: (n: string) => `图 ${bare(n)}`,
      kind: { fig: (n: string) => `图 ${bare(n)}`, tbl: (n: string) => `表 ${bare(n)}` },
      chaptersInPart: "本卷各章",
      pagerLabel: (kind: string, num: string, title: string, roman?: string) =>
        kind === "part" ? `第${["", "一", "二", "三"][["", "I", "II", "III"].indexOf(roman ?? "")]}卷：${title}` : kind === "chapter" ? `${num} ${title}` : title,
    },
    en: {
      chapter: (n: string) => n,
      chapterShort: (n: string) => n,
      section: (n: string) => `Section ${bare(n)} of ${n.split(".")[0]}`,
      figure: (n: string) => `Figure ${bare(n)}`,
      kind: { fig: (n: string) => `Figure ${bare(n)}`, tbl: (n: string) => `Table ${bare(n)}` },
      pagerLabel: (kind: string, num: string, title: string, roman?: string) =>
        kind === "part" ? `Part ${roman}: ${title}` : kind === "chapter" ? `${num}: ${title}` : title,
    },
  },
  checks: { status: true, brief: false, translated: true },
  // Indigo, the blue-black of ledger ink: links, and in figures the cash of the company.
  theme: {
    accent: "#3d3f94", "accent-ink": "#2f3174", "accent-soft": "#ededf8",
    dark: { accent: "#a3a6ee", "accent-ink": "#bfc1f5", "accent-soft": "#24254a" },
  },
  header: { logo: "src/styles/logo.svg", repo: false },
  footer: {
    author: { name: "欧长坤", url: "https://changkun.de" },
    org: { name: "Latere AI", url: "https://latere.ai", mark: "src/styles/latere-mark.svg" },
    source: false,
  },
  hooks: [
    kinds({
      zh: { ground: "预备章", principles: "原理", practice: "实践", transfer: "迁移", cases: "案例" },
      en: { ground: "Groundwork", principles: "Principle", practice: "Practice", transfer: "Transfer", cases: "Case" },
    }),
    footerAuthor({ en: "Changkun Ou" }), lines(), frameInContents(), volumes(), photos(), head({
      zh: "写给企业 owner 的经营入门：用少数原理判断定价、获客、现金、融资和用人的问题，再变成可以照做的步骤，并用公司的案例检验。",
      en: "Running a business for owners without a background in finance: a few principles, the steps that follow from them, and the companies that put them to the test.",
    })],
});
