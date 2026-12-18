// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { SearchGuidance } from "./SearchGuidance";
import type { SearchGuidanceProps } from "./types";

const props: SearchGuidanceProps = {
  tipsLabel: "Try The Following",
  tips: ["Check your spelling and try again.", "Search for simpler terms."],
  recommendedLabel: "ISC2 Recommends",
  recommended: [
    { label: "ISC2 Certification Training", href: "/training" },
    { label: "ISC2 Certifications", href: "/certifications" },
  ],
  quickLabel: "Quick Access",
  quickLinks: [{ label: "My Courses", href: "/Dashboard/Courses-Exams" }],
};

test("each guidance group is a region named by its label and the groups keep DOM order", () => {
  document.body.innerHTML = renderToStaticMarkup(<SearchGuidance {...props} />);
  const sections = [
    ...document.body.querySelectorAll<HTMLElement>(
      '[data-slot="search-guidance"] section',
    ),
  ];
  expect(
    sections.map((section) => section.getAttribute("aria-labelledby")),
  ).toEqual(
    sections.map(
      (section) =>
        section.querySelector<HTMLElement>(
          '[data-slot="search-guidance-label"]',
        )?.id,
    ),
  );
  for (const section of sections) {
    const label = section.querySelector<HTMLElement>(
      '[data-slot="search-guidance-label"]',
    );
    expect(["SPAN", "P", "DIV"]).toContain(label?.tagName ?? null);
    expect(label?.closest("h1, h2, h3, h4, h5, h6")).toBeNull();
    expect(label?.querySelector("a, button, [tabindex]")).toBeNull();
  }
});

test("the guidance row has no axe violations", async () => {
  await expectNoA11yViolations(
    renderToStaticMarkup(<SearchGuidance {...props} />),
  );
});
