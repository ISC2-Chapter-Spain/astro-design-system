import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const componentsRoot = path.join(root, "packages/ui/src/components");

/** Tier order. A component imports from a lower tier only. */
const tiers = [
  "particles",
  "atoms",
  "molecules",
  "organisms",
  "templates",
  "pages",
] as const;

type Tier = (typeof tiers)[number];

type RawElement = "button" | "a" | "img" | "input";

type ComponentSource = {
  /** Repo-relative path. */
  file: string;
  tier: Tier;
  source: string;
};

type RawElementHit = {
  file: string;
  element: RawElement;
  line: number;
};

type TierImportViolation = {
  file: string;
  specifier: string;
};

/**
 * Deviations the two rules below tolerate, next to the rule they relax. A
 * raw-element entry is keyed by file and element, a same-tier import by file
 * and specifier. Every entry names the ADR or the documented layout decision
 * that relaxes the rule, and an entry that no longer fires fails the suite.
 */
const exceptions: readonly (
  | { kind: "raw-element"; file: string; element: RawElement; reason: string }
  | {
      kind: "same-tier-import";
      file: string;
      specifier: string;
      reason: string;
    }
)[] = [
  {
    kind: "raw-element",
    file: "packages/ui/src/components/molecules/email-news-list/EmailNewsList.tsx",
    element: "a",
    reason:
      "ADR 0010: the email news list keeps its inline underlined anchor inside a presentation table.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/molecules/email-post-card/EmailPostCard.tsx",
    element: "a",
    reason:
      "ADR 0010: the email post card keeps its inline anchor inside a presentation table.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/molecules/email-post-card/EmailPostCard.tsx",
    element: "img",
    reason:
      "ADR 0010: the email post card keeps its raw image so every mail client reads the fixed cell size.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/organisms/email-branded-header/EmailBrandedHeader.tsx",
    element: "a",
    reason:
      "ADR 0010: the email header keeps its inline anchor inside a presentation table.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/organisms/email-branded-header/EmailBrandedHeader.tsx",
    element: "img",
    reason:
      "ADR 0010: the email header keeps its raw image so every mail client reads the fixed cell size.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/organisms/email-branded-footer/EmailBrandedFooter.tsx",
    element: "a",
    reason:
      "ADR 0010: the email footer keeps its inline anchors inside a presentation table.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/organisms/email-branded-footer/EmailBrandedFooter.tsx",
    element: "img",
    reason:
      "ADR 0010: the email footer keeps its raw image so every mail client reads the fixed cell size.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/molecules/nav-dropdown/NavDropdown.tsx",
    element: "button",
    reason:
      "README NavDropdown paragraph: the trigger carries the navigation trigger classes and the imperative ref and aria wiring, not the Button base.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/organisms/home-banner/HomeBanner.tsx",
    element: "a",
    reason:
      "README HomeBanner paragraph: the anchor is the child the Button atom's asChild slot renders, not a bypassed atom.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/organisms/linkedin-post-single-image/LinkedInPostSingleImage.tsx",
    element: "a",
    reason:
      "README LinkedIn paragraphs: the fixed square export canvas keeps its raw logo anchor pinned by scripts/linkedin.mjs.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/organisms/linkedin-post-single-image/LinkedInPostSingleImage.tsx",
    element: "img",
    reason:
      "README LinkedIn paragraphs: the fixed square export canvas keeps raw images pinned by scripts/linkedin.mjs.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/organisms/linkedin-post-carousel-slide/LinkedInPostCarouselSlide.tsx",
    element: "a",
    reason:
      "README LinkedIn paragraphs: the fixed square export canvas keeps its raw logo anchor pinned by scripts/linkedin.mjs.",
  },
  {
    kind: "raw-element",
    file: "packages/ui/src/components/organisms/linkedin-post-carousel-slide/LinkedInPostCarouselSlide.tsx",
    element: "img",
    reason:
      "README LinkedIn paragraphs: the fixed square export canvas keeps raw images pinned by scripts/linkedin.mjs.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/molecules/quiz-step/QuizStep.tsx",
    specifier: "../radio-field",
    reason:
      "README QuizStep paragraph: the step composes the RadioField molecule at the same tier.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/templates/legal-page-shell/LegalPageShell.tsx",
    specifier: "../marketing-page-shell",
    reason:
      "README LegalPageShell paragraph: the legal shell frames through the MarketingPageShell template at the same tier.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/templates/insights-index-shell/InsightsIndexShell.tsx",
    specifier: "../marketing-page-shell",
    reason:
      "README InsightsIndexShell paragraph: the index shell frames through the MarketingPageShell template at the same tier.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/templates/insights-article-shell/InsightsArticleShell.tsx",
    specifier: "../marketing-page-shell",
    reason:
      "README InsightsArticleShell paragraph: the article shell frames through the MarketingPageShell template at the same tier.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/organisms/site-header/SiteHeader.tsx",
    specifier: "../site-header-menu",
    reason:
      "README SiteHeader paragraph: each menu entry opens the SiteHeaderMenu organism at the same tier.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/organisms/site-header/SiteHeader.tsx",
    specifier: "../site-search",
    reason:
      "README SiteHeader paragraph: the search trigger opens the SiteSearch organism at the same tier.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/organisms/site-header/SiteHeader.tsx",
    specifier: "../site-header-utility-bar",
    reason:
      "README SiteHeader paragraph: the header renders the SiteHeaderUtilityBar organism at the same tier.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/organisms/site-header-utility-bar/SiteHeaderUtilityBar.tsx",
    specifier: "../site-header-mini-cart",
    reason:
      "README SiteHeaderUtilityBar paragraph: the bar composes the SiteHeaderMiniCart organism at the same tier from the mini cart props.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/organisms/site-header-utility-bar/types.ts",
    specifier: "../site-header-mini-cart",
    reason:
      "README SiteHeaderUtilityBar paragraph: the bar cart props reuse the SiteHeaderMiniCartProps type the mini cart organism owns.",
  },
  {
    kind: "same-tier-import",
    file: "packages/ui/src/components/organisms/site-header/types.ts",
    specifier: "../site-header-utility-bar/types",
    reason:
      "README SiteHeader paragraph: the header reuses the currency and mini cart props types the utility bar owns.",
  },
];

const rawElementPattern = /<(button|a|img|input)(?=[\s>])/g;
const importPattern = /(?:from|import)\s+"([^"]+)"/g;

function tierIndex(tier: Tier): number {
  return tiers.indexOf(tier);
}

function collects(entry: string): boolean {
  return !entry.endsWith(".test.tsx") && !entry.endsWith(".stories.tsx");
}

function readTier(tier: Tier): ComponentSource[] {
  const tierRoot = path.join(componentsRoot, tier);
  const files: ComponentSource[] = [];
  const pending = [tierRoot];
  while (pending.length > 0) {
    const dir = pending.pop();
    if (dir === undefined) {
      break;
    }
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        pending.push(full);
        continue;
      }
      if (!collects(entry.name) || !/\.(ts|tsx)$/.test(entry.name)) {
        continue;
      }
      files.push({
        file: path.relative(root, full),
        tier,
        source: readFileSync(full, "utf8"),
      });
    }
  }
  return files;
}

function componentSources(): ComponentSource[] {
  return tiers.flatMap((tier) => readTier(tier));
}

/**
 * Import specifiers that break the tier direction: an import into another
 * component of the same tier or of a higher tier. Imports inside the
 * component's own directory, and imports outside the component tiers, are
 * allowed.
 */
function tierImportViolations(source: ComponentSource): TierImportViolation[] {
  const componentDir = source.file.split(path.sep).slice(0, 6).join(path.sep);
  const violations: TierImportViolation[] = [];
  for (const match of source.source.matchAll(importPattern)) {
    const specifier = match[1];
    if (!specifier.startsWith(".")) {
      continue;
    }
    const resolved = path.resolve(
      path.dirname(path.join(root, source.file)),
      specifier,
    );
    const relative = path.relative(componentsRoot, resolved);
    if (relative.startsWith("..")) {
      continue;
    }
    const segments = relative.split(path.sep);
    const targetTier = segments[0];
    if (!tiers.includes(targetTier as Tier)) {
      continue;
    }
    const targetDir = path.join(
      "packages/ui/src/components",
      segments.slice(0, 2).join(path.sep),
    );
    if (targetDir === componentDir) {
      continue;
    }
    if (tierIndex(targetTier as Tier) >= tierIndex(source.tier)) {
      violations.push({ file: source.file, specifier });
    }
  }
  return violations;
}

function rawElementHits(source: ComponentSource): RawElementHit[] {
  const hits: RawElementHit[] = [];
  for (const match of source.source.matchAll(rawElementPattern)) {
    const element = match[1] as RawElement;
    const line = source.source.slice(0, match.index ?? 0).split("\n").length;
    hits.push({ file: source.file, element, line });
  }
  return hits;
}

function componentRawHits(sources: ComponentSource[]): RawElementHit[] {
  return sources
    .filter((source) => source.tier !== "particles" && source.tier !== "atoms")
    .flatMap((source) => rawElementHits(source));
}

function isExceptedHit(hit: RawElementHit): boolean {
  return exceptions.some(
    (entry) =>
      entry.kind === "raw-element" &&
      entry.file === hit.file &&
      entry.element === hit.element,
  );
}

function isExceptedImport(violation: TierImportViolation): boolean {
  return exceptions.some(
    (entry) =>
      entry.kind === "same-tier-import" &&
      entry.file === violation.file &&
      entry.specifier === violation.specifier,
  );
}

function staleEntries(
  violations: TierImportViolation[],
  hits: RawElementHit[],
): string[] {
  return exceptions
    .filter((entry) => {
      if (entry.kind === "raw-element") {
        return !hits.some(
          (hit) => hit.file === entry.file && hit.element === entry.element,
        );
      }
      return !violations.some(
        (violation) =>
          violation.file === entry.file &&
          violation.specifier === entry.specifier,
      );
    })
    .map((entry) =>
      entry.kind === "raw-element"
        ? `${entry.file} (${entry.element})`
        : `${entry.file} (${entry.specifier})`,
    );
}

test("every component import points at a lower tier or a listed same-tier exception", () => {
  const sources = componentSources();
  expect(sources.length).toBeGreaterThan(0);
  expect(
    sources.flatMap(tierImportViolations).filter((v) => !isExceptedImport(v)),
  ).toEqual([]);
});

test("the rule rejects an organism that imports a template and a molecule that imports its own tier", () => {
  const organism: ComponentSource = {
    file: "packages/ui/src/components/organisms/sample/Sample.tsx",
    tier: "organisms",
    source:
      'import { MarketingPageShell } from "../../templates/marketing-page-shell";\n',
  };
  const molecule: ComponentSource = {
    file: "packages/ui/src/components/molecules/sample/Sample.tsx",
    tier: "molecules",
    source: 'import { InsightCard } from "../insight-card/InsightCard";\n',
  };
  const lower: ComponentSource = {
    file: "packages/ui/src/components/molecules/sample/Sample.tsx",
    tier: "molecules",
    source: 'import { Button } from "../../atoms/button";\n',
  };
  const organismViolations = tierImportViolations(organism);
  const moleculeViolations = tierImportViolations(molecule);
  expect(organismViolations).toEqual([
    {
      file: "packages/ui/src/components/organisms/sample/Sample.tsx",
      specifier: "../../templates/marketing-page-shell",
    },
  ]);
  expect(moleculeViolations).toEqual([
    {
      file: "packages/ui/src/components/molecules/sample/Sample.tsx",
      specifier: "../insight-card/InsightCard",
    },
  ]);
  expect(organismViolations.filter(isExceptedImport)).toEqual([]);
  expect(moleculeViolations.filter(isExceptedImport)).toEqual([]);
  expect(tierImportViolations(lower)).toEqual([]);
});

test("no component outside the atoms and particles tiers renders a raw button, anchor, image or input", () => {
  const hits = componentRawHits(componentSources());
  expect(hits.filter((hit) => !isExceptedHit(hit))).toEqual([]);
});

test("the rule rejects a raw button in a molecule", () => {
  const molecule: ComponentSource = {
    file: "packages/ui/src/components/molecules/sample/Sample.tsx",
    tier: "molecules",
    source: '<button type="button">Save</button>;\n',
  };
  const hits = componentRawHits([molecule]);
  expect(hits).toEqual([
    {
      file: "packages/ui/src/components/molecules/sample/Sample.tsx",
      element: "button",
      line: 1,
    },
  ]);
  expect(hits.filter((hit) => !isExceptedHit(hit))).toHaveLength(1);
});

test("every declared exception is still live and names its reason", () => {
  const sources = componentSources();
  const violations = sources.flatMap(tierImportViolations);
  const hits = componentRawHits(sources);
  expect(staleEntries(violations, hits)).toEqual([]);
  for (const entry of exceptions) {
    expect(
      entry.reason.length,
      `${entry.file} (${entry.kind})`,
    ).toBeGreaterThan(0);
  }
  expect(staleEntries([], [])).toEqual(
    exceptions.map((entry) =>
      entry.kind === "raw-element"
        ? `${entry.file} (${entry.element})`
        : `${entry.file} (${entry.specifier})`,
    ),
  );
});
