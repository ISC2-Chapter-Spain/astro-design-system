import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import {
  axeViolations,
  expectNoA11yViolations,
} from "../../../../../../tests/a11y/axe";
import { ContactForm } from "./ContactForm";

function mount(node: React.ReactNode): HTMLElement {
  document.body.innerHTML = renderToStaticMarkup(node);
  const element = document.body.firstElementChild;
  if (!element) {
    throw new Error("Contact form did not render.");
  }
  return element as HTMLElement;
}

const topics = [
  { value: "membresia", label: "Membresía" },
  { value: "evento", label: "Evento" },
];

const chapter = {
  id: "contact",
  title: "Contacto",
  nameLabel: "Nombre",
  emailLabel: "Correo",
  topicLabel: "Motivo",
  topicPlaceholder: "Elige un motivo",
  topicOptions: topics,
  messageLabel: "Mensaje",
  consentLabel: "Acepto que el capítulo guarde este mensaje.",
  submitLabel: "Enviar",
};

test("a named form can receive focus and has no axe violations", async () => {
  const section = mount(<ContactForm {...chapter} />);
  expect(section.tagName).toBe("SECTION");
  expect(section.getAttribute("aria-labelledby")).toBe("contact");
  const title = section.querySelector("h2");
  expect(title?.id).toBe("contact");
  expect(title?.textContent).toBe("Contacto");
  const name = section.querySelector<HTMLInputElement>('input[name="name"]');
  name?.focus();
  expect(document.activeElement).toBe(name);
  await expectNoA11yViolations(section.outerHTML);
});

test("a submit control with no accessible name is reported", async () => {
  mount(<ContactForm {...chapter} submitLabel="" />);
  const violations = await axeViolations(document.body.innerHTML);
  expect(violations.map((violation) => violation.id)).toContain("button-name");
});

test("submit reports the values and does not navigate", () => {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserverStub;
  const onSubmit = vi.fn();
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  flushSync(() => {
    root.render(<ContactForm {...chapter} onSubmit={onSubmit} />);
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
  const form = host.querySelector("form");
  const event = new Event("submit", { bubbles: true, cancelable: true });
  flushSync(() => {
    form?.dispatchEvent(event);
  });
  expect(event.defaultPrevented).toBe(true);
  expect(onSubmit).toHaveBeenCalledOnce();
  expect(onSubmit).toHaveBeenCalledWith({
    name: "Ada",
    email: "",
    topic: "",
    message: "",
    consent: false,
  });
  root.unmount();
});
