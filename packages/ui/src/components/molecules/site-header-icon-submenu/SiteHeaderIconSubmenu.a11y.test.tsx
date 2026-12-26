import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { CertificationIcon } from "../../atoms/certification-icon";
import { SiteHeaderIconSubmenu } from "./SiteHeaderIconSubmenu";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("SiteHeaderIconSubmenu did not render.");
  }
  return element as HTMLElement;
}

const items = [
  {
    icon: { src: "https://cdn.example.com/cc.svg", alt: "" },
    title: "CC",
    description: "Cybersecurity Foundations",
    href: "/training/online-self-paced/cc-online-self-paced",
  },
  {
    icon: (
      <CertificationIcon certification="cissp" className="size-6 shrink-0" />
    ),
    title: "CISSP",
    description: "Certified Information Systems Security Professional",
    href: "/training/online-self-paced/cissp",
  },
];

test("the titled icon grid is one h2 over a ul of anchored items with no axe violations", async () => {
  const block = mount(
    <SiteHeaderIconSubmenu title="Online Self-Paced Courses" items={items} />,
  );
  expect(block.querySelectorAll("h1,h2,h3,h4,h5,h6")).toHaveLength(1);
  expect(block.querySelector("h2")?.textContent).toBe(
    "Online Self-Paced Courses",
  );
  const links = [...block.querySelectorAll("ul > li > a")];
  expect(links.map((link) => link.getAttribute("href"))).toEqual(
    items.map((item) => item.href),
  );
  expect(links.map((link) => link.textContent)).toEqual(
    items.map((item) => item.title + item.description),
  );
  expect(block.querySelectorAll("button,input,select,textarea")).toHaveLength(
    0,
  );
  await expectNoA11yViolations(document.body.innerHTML);
});

test("an untitled icon grid stays clean for assistive tech", async () => {
  const block = mount(<SiteHeaderIconSubmenu items={items} />);
  expect(block.querySelectorAll("h1,h2,h3,h4,h5,h6")).toHaveLength(0);
  expect(block.querySelectorAll("ul > li > a")).toHaveLength(2);
  await expectNoA11yViolations(block.outerHTML);
});
