import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { SiteHeaderTextSubmenu } from "./SiteHeaderTextSubmenu";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("SiteHeaderTextSubmenu did not render.");
  }
  return element as HTMLElement;
}

const links = [
  { label: "Explore Education", href: "/professional-development" },
  { label: "Certifications", href: "/certifications" },
  { label: "Member Benefits", href: "/membership" },
];

test("the titled link list is one h2 over a ul of plain links with no axe violations", async () => {
  const block = mount(
    <SiteHeaderTextSubmenu title="Build New Expertise" links={links} />,
  );
  expect(block.querySelectorAll("h1,h2,h3,h4,h5,h6")).toHaveLength(1);
  expect(block.querySelector("h2")?.textContent).toBe("Build New Expertise");
  const items = [...block.querySelectorAll("ul > li > a")];
  expect(items.map((item) => item.textContent)).toEqual(
    links.map((link) => link.label),
  );
  expect(items.map((item) => item.getAttribute("href"))).toEqual(
    links.map((link) => link.href),
  );
  expect(
    block.querySelectorAll("img,button,input,select,textarea"),
  ).toHaveLength(0);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("a longer list keeps the block clean for assistive tech", async () => {
  const block = mount(
    <SiteHeaderTextSubmenu
      title="Certification"
      links={[
        { label: "CISSP", href: "/certifications/cissp" },
        { label: "CCSP", href: "/certifications/ccsp" },
        { label: "CGRC", href: "/certifications/cgrc" },
        { label: "SSCP", href: "/certifications/sscp" },
        { label: "CC", href: "/certifications/cc" },
      ]}
    />,
  );
  expect(block.querySelectorAll("ul > li > a")).toHaveLength(5);
  await expectNoA11yViolations(block.outerHTML);
});
