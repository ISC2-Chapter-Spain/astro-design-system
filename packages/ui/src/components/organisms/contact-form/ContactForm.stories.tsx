import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ContactForm, type ContactFormProps } from "./ContactForm";

/**
 * ContactForm collects a chapter contact message.
 * The title, each label, and each validation message come from the caller.
 */
const meta = {
  title: "organisms/ContactForm",
  component: ContactForm,
  tags: ["autodocs"],
} satisfies Meta<typeof ContactForm>;

export default meta;

type Story = StoryObj<typeof meta>;

const topics = {
  es: [
    { value: "membresia", label: "Membresía" },
    { value: "evento", label: "Evento" },
  ],
  en: [
    { value: "membership", label: "Membership" },
    { value: "event", label: "Event" },
  ],
} as const;

function SubmitDemo(props: ContactFormProps) {
  const [sent, setSent] = useState("");
  return (
    <div>
      <ContactForm
        {...props}
        onSubmit={(values) => {
          setSent(values.name);
        }}
      />
      <p className="mt-2 text-sm text-foreground">{sent}</p>
    </div>
  );
}

/** Spanish contact form. Submit prints the name. */
export const Default: Story = {
  args: {
    id: "contact",
    title: "Contacto",
    nameLabel: "Nombre",
    emailLabel: "Correo",
    topicLabel: "Motivo",
    topicPlaceholder: "Elige un motivo",
    topicOptions: topics.es,
    messageLabel: "Mensaje",
    consentLabel: "Acepto que el capítulo guarde este mensaje.",
    submitLabel: "Enviar",
  },
  render: (args) => <SubmitDemo {...args} />,
};

/** English contact form with the same fields. */
export const English: Story = {
  args: {
    id: "reach",
    title: "Contact",
    nameLabel: "Name",
    emailLabel: "Email",
    topicLabel: "Topic",
    topicPlaceholder: "Choose a topic",
    topicOptions: topics.en,
    messageLabel: "Message",
    consentLabel: "I agree the chapter may keep this message.",
    submitLabel: "Send",
  },
  render: (args) => <SubmitDemo {...args} />,
};

/** Validation messages supplied by the caller. */
export const Invalid: Story = {
  args: {
    id: "contact-invalid",
    title: "Contacto",
    nameLabel: "Nombre",
    emailLabel: "Correo",
    topicLabel: "Motivo",
    topicPlaceholder: "Elige un motivo",
    topicOptions: topics.es,
    messageLabel: "Mensaje",
    consentLabel: "Acepto que el capítulo guarde este mensaje.",
    submitLabel: "Enviar",
    errors: {
      name: "Escribe tu nombre.",
      email: "Escribe un correo válido.",
      topic: "Elige un motivo válido.",
      message: "Escribe un mensaje.",
      consent: "Hace falta tu consentimiento.",
    },
  },
};
