import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { SiteHeaderMenu } from "./SiteHeaderMenu";
import type { SiteHeaderMenuColumn } from "./types";

const columns: readonly SiteHeaderMenuColumn[] = [
  {
    heading: "Our Association",
    items: [
      { label: "Who We Are", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
    ],
  },
  {
    items: [
      { label: "Advocacy", href: "/about/advocacy" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    heading: "Programs",
    items: [
      { label: "Workforce Research", href: "/research" },
      {
        label: "Cybersecurity Scholarships",
        href: "https://www.iamcybersafe.org/s/scholarships",
        external: true,
      },
    ],
  },
];

test("the panel announces its title, its column headings and its links in order", () => {
  document.body.innerHTML = renderToStaticMarkup(
    <SiteHeaderMenu title="About ISC2" columns={columns} />,
  );
  const panel = document.body.querySelector<HTMLElement>(
    '[data-slot="site-header-menu"]',
  );
  expect(panel?.querySelector("h2")?.textContent).toBe("About ISC2");
  expect(
    [...document.body.querySelectorAll("h3")].map((h) => h.textContent),
  ).toEqual(["Our Association", "Programs"]);
  expect(
    [...document.body.querySelectorAll("a")].map((a) => a.textContent),
  ).toEqual([
    "Who We Are",
    "Leadership",
    "Advocacy",
    "Contact Us",
    "Workforce Research",
    "Cybersecurity Scholarships",
  ]);
  document.body.innerHTML = "";
});

test("the panel has no axe violations", async () => {
  await expectNoA11yViolations(
    renderToStaticMarkup(
      <SiteHeaderMenu title="About ISC2" columns={columns} />,
    ),
  );
});
