import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { ContactForm } from "./ContactForm";

const topics = [
  { value: "membresia", label: "Membresía" },
  { value: "evento", label: "Evento" },
] as const;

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
} as const;

test("names the form and shows the contact fields", () => {
  const html = renderToStaticMarkup(<ContactForm {...chapter} />);
  expect(html).toContain('data-slot="contact-form"');
  expect(html).toMatch(
    /<section(?=[^>]*aria-labelledby="contact")(?=[^>]*bg-background)(?=[^>]*w-full)[^>]*>/,
  );
  expect(html).toMatch(
    /<h2(?=[^>]*id="contact")(?=[^>]*text-foreground)[^>]*>Contacto<\/h2>/,
  );
  expect(html).toContain("<form");
  expect(html.match(/data-slot="input-field"/g)?.length).toBe(2);
  expect(html).toContain(">Nombre<");
  expect(html).toContain('name="name"');
  expect(html).toContain(">Correo<");
  expect(html).toContain('type="email"');
  expect(html).toContain('name="email"');
  expect(html).toContain('data-slot="select-field"');
  expect(html).toContain(">Motivo<");
  expect(html).toContain(">Elige un motivo<");
  expect(html).toContain('name="topic"');
  expect(html).toContain('data-slot="textarea-field"');
  expect(html).toContain(">Mensaje<");
  expect(html).toContain('name="message"');
  expect(html).toContain('data-slot="checkbox-field"');
  expect(html).toContain(">Acepto que el capítulo guarde este mensaje.<");
  expect(html).toMatch(
    /<button(?=[^>]*type="submit")(?=[^>]*bg-primary)[^>]*>Enviar<\/button>/,
  );
  expect(html).toContain("focus-visible:ring-ring");
  const section = html.match(/<section[^>]*>/)?.[0] ?? "";
  expect(section).not.toContain("style=");
});

test("shows the validation messages the caller supplies", () => {
  const html = renderToStaticMarkup(
    <ContactForm
      {...chapter}
      errors={{
        name: "Escribe tu nombre.",
        email: "Escribe un correo válido.",
        topic: "Elige un motivo válido.",
        message: "Escribe un mensaje.",
        consent: "Hace falta tu consentimiento.",
      }}
    />,
  );
  expect(html).toContain(">Escribe tu nombre.<");
  expect(html).toContain(">Escribe un correo válido.<");
  expect(html).toContain(">Elige un motivo válido.<");
  expect(html).toContain(">Escribe un mensaje.<");
  expect(html).toContain(">Hace falta tu consentimiento.<");
  expect(html).toContain('aria-invalid="true"');
  expect(html).toContain("text-destructive");
});

test("omits consent when it is not configured", () => {
  const html = renderToStaticMarkup(
    <ContactForm
      id="contact"
      title="Contacto"
      nameLabel="Nombre"
      emailLabel="Correo"
      topicLabel="Motivo"
      topicOptions={topics}
      messageLabel="Mensaje"
      submitLabel="Enviar"
    />,
  );
  expect(html).not.toContain('data-slot="checkbox-field"');
  expect(html).not.toContain("Acepto");
  expect(html).toContain(">Enviar<");
});

test("renders the same form in English", () => {
  const html = renderToStaticMarkup(
    <ContactForm
      id="reach"
      title="Contact"
      nameLabel="Name"
      emailLabel="Email"
      topicLabel="Topic"
      topicPlaceholder="Choose a topic"
      topicOptions={[
        { value: "membership", label: "Membership" },
        { value: "event", label: "Event" },
      ]}
      messageLabel="Message"
      consentLabel="I agree the chapter may keep this message."
      submitLabel="Send"
    />,
  );
  expect(html).toContain('aria-labelledby="reach"');
  expect(html).toContain(">Contact<");
  expect(html).toContain(">Name<");
  expect(html).toContain(">Email<");
  expect(html).toContain(">Topic<");
  expect(html).toContain(">Choose a topic<");
  expect(html).toContain(">Message<");
  expect(html).toContain(">I agree the chapter may keep this message.<");
  expect(html).toContain(">Send<");
  expect(html).not.toContain("Contacto");
  expect(html).not.toContain("Nombre");
  expect(html).not.toContain("Correo");
  expect(html).not.toContain("Motivo");
  expect(html).not.toContain("Mensaje");
  expect(html).not.toContain("Acepto");
  expect(html).not.toContain("Enviar");
});

test("contact form source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "ContactForm.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Contacto|Nombre|Correo|Motivo|Mensaje|Acepto|Enviar|Contact|Name|Email|Topic|Message|Send|Membership)["']/,
    );
  }
});
