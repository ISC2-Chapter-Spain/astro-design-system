// @vitest-environment jsdom
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import type { SearchGuidanceProps } from "../../molecules/search-guidance/types";
import { SiteSearch } from "./SiteSearch";

const guidance: SearchGuidanceProps = {
  tipsLabel: "Try The Following",
  tips: ["Check your spelling and try again."],
  recommendedLabel: "ISC2 Recommends",
  recommended: [{ label: "ISC2 Certifications", href: "/certifications" }],
  quickLabel: "Quick Access",
  quickLinks: [{ label: "My Courses", href: "/courses" }],
};

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = "";
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(node);
  });
  return host;
}

test("the closed search panel has no axe violations", async () => {
  document.body.innerHTML = renderToStaticMarkup(
    <SiteSearch guidanceItems={guidance} />,
  );
  await expectNoA11yViolations(document.body.innerHTML);
});

test("the open search panel has no axe violations", async () => {
  const host = mount(
    <SiteSearch open initialQuery="ISC2" guidanceItems={guidance} />,
  );
  expect(host.querySelector("input")?.getAttribute("aria-label")).toBe(
    "Search ISC2...",
  );
  await expectNoA11yViolations(host.innerHTML);
});
