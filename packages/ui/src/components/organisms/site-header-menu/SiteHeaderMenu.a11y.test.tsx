// @vitest-environment jsdom
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { SiteHeaderIconSubmenu } from "../../molecules/site-header-icon-submenu";
import { SiteHeaderImageCta } from "../../molecules/site-header-image-cta";
import { SiteHeaderMenuInfo } from "../../molecules/site-header-menu-info";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteHeaderMenu } from "./SiteHeaderMenu";

function textBlock(title: string, href: string) {
  return (
    <SiteHeaderTextSubmenu
      title={title}
      links={[{ label: `${title} overview`, href }]}
    />
  );
}

function menuBlocks() {
  return (
    <>
      <SiteHeaderMenuInfo
        title="Explore ISC2"
        description="Find the path that fits your career."
      />
      {textBlock("Certifications", "/certifications")}
      <SiteHeaderIconSubmenu
        title="Courses"
        items={[
          {
            icon: (
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                />
              </svg>
            ),
            title: "CC",
            description: "Cybersecurity Foundations",
            href: "/courses/cc",
          },
        ]}
      />
      <SiteHeaderImageCta
        href="/ai-security"
        title="AI Security Academy"
        linkText="Explore"
        image={{ src: "https://placehold.org/640x640", alt: "" }}
      />
    </>
  );
}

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

test("the closed header menu has no axe violations", async () => {
  document.body.innerHTML = renderToStaticMarkup(
    <header className="border-b border-border">
      <SiteHeaderMenu label="Main menu">{menuBlocks()}</SiteHeaderMenu>
    </header>,
  );
  await expectNoA11yViolations(document.body.innerHTML);
});

test("the open header menu with three columns has no axe violations", async () => {
  const host = mount(
    <header className="relative border-b border-border">
      <SiteHeaderMenu open label="Main menu">
        {menuBlocks()}
      </SiteHeaderMenu>
    </header>,
  );
  expect(
    host
      .querySelector('[data-slot="site-header-menu"]')
      ?.getAttribute("aria-label"),
  ).toBe("Main menu");
  await expectNoA11yViolations(host.innerHTML);
});

test("the open header menu with six columns has no axe violations", async () => {
  const host = mount(
    <header className="relative border-b border-border">
      <SiteHeaderMenu open columns={6} label="Main menu">
        {menuBlocks()}
        {textBlock("Training", "/training")}
        {textBlock("Resources", "/resources")}
        {textBlock("Community", "/community")}
      </SiteHeaderMenu>
    </header>,
  );
  await expectNoA11yViolations(host.innerHTML);
});
