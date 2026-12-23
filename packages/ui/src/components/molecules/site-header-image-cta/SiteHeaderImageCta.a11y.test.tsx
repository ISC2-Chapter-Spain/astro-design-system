import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectNoA11yViolations } from "../../../../../../tests/a11y/axe";
import { SiteHeaderImageCta } from "./SiteHeaderImageCta";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("SiteHeaderImageCta did not render.");
  }
  return element as HTMLElement;
}

const props = {
  href: "/professional-development/ai-security-academy",
  title: "New: ISC2 AI Security Academy",
  linkText: "Explore Flexible Learning",
  image: {
    src: "https://cdn.example.com/ai-security-academy.jpg",
    alt: "",
  },
};

test("the square image block is one link with a level-two heading and no axe violations", async () => {
  const block = mount(<SiteHeaderImageCta {...props} />);
  expect(block.getAttribute("data-slot")).toBe("site-header-image-cta");
  expect(block.tagName).toBe("A");
  expect(block.getAttribute("href")).toBe(props.href);

  const headings = block.querySelectorAll("h1,h2,h3,h4,h5,h6");
  expect(headings).toHaveLength(1);
  expect(headings[0].tagName).toBe("H2");
  expect(headings[0].textContent).toBe(props.title);

  const images = block.querySelectorAll("img");
  expect(images).toHaveLength(1);
  expect(images[0].getAttribute("alt")).toBe("");
  expect(block.querySelectorAll("a button,input,select,textarea")).toHaveLength(
    0,
  );
  expect(block.textContent).toContain(props.title);
  expect(block.textContent).toContain(props.linkText);
  await expectNoA11yViolations(document.body.innerHTML);
});

test("a custom heading tag keeps a single link and passes axe", async () => {
  const block = mount(<SiteHeaderImageCta {...props} titleAs="h3" />);
  expect(block.querySelectorAll("h1,h2")).toHaveLength(0);
  expect(block.querySelectorAll("h3")).toHaveLength(1);
  expect(block.querySelector("h3")?.textContent).toBe(props.title);
  await expectNoA11yViolations(block.outerHTML);
});
