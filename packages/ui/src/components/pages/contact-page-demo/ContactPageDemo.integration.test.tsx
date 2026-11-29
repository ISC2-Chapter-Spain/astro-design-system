import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { expectPageComposition } from "../../../../../../tests/integration/page";
import { ContactPageDemo } from "./ContactPageDemo";

test("the spanish contact page is one page with the contact form", () => {
  const html = renderToStaticMarkup(<ContactPageDemo />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html.match(/<h1\b/g)?.length).toBe(1);
  expect(html).toContain('id="content"');
  expect(html).toContain('data-slot="marketing-page-shell"');
  expect(html).toContain('data-slot="site-header"');
  expect(html).toContain('data-slot="contact-form"');
  expect(html).toContain('data-slot="site-footer"');
  expect(html).toContain("Saltar al contenido");
  expect(html).toContain("Contacto");
  expect(html).toContain("Nombre");
  expect(html).toContain("Enviar");
  expect(html).toContain('href="/ds/contact"');
  expect(html).not.toContain('role="status"');
});

test("the english contact page uses the english fixture", () => {
  const html = renderToStaticMarkup(<ContactPageDemo locale="en" />);
  expectPageComposition(html);
  expect(html.match(/<main\b/g)?.length).toBe(1);
  expect(html).toContain("Skip to content");
  expect(html).toContain("Contact");
  expect(html).toContain("Name");
  expect(html).toContain("Send");
  expect(html).toContain('href="/ds/contact/en"');
  expect(html).not.toContain("Saltar al contenido");
  expect(html).not.toContain("Contacto");
  expect(html).not.toContain("Nombre");
  expect(html).not.toContain("Enviar");
});

test("submit keeps the message in the demo", () => {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub;
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<ContactPageDemo />);
  });
  const name = host.querySelector<HTMLInputElement>('input[name="name"]');
  if (!name) {
    throw new Error("Name field did not render.");
  }
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;
  setter?.call(name, "Ada");
  flushSync(() => {
    name.dispatchEvent(new Event("input", { bubbles: true }));
  });
  const form = host.querySelector('[data-slot="contact-form"] form');
  const event = new Event("submit", { bubbles: true, cancelable: true });
  flushSync(() => {
    form?.dispatchEvent(event);
  });
  expect(event.defaultPrevented).toBe(true);
  const status = host.querySelector('[role="status"]');
  expect(status?.textContent).toContain("Ada");
  expect(status?.textContent).toContain("no se ha enviado");
  root.unmount();
});
