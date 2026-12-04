import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { SelectFieldOption } from "../../molecules/select-field";
import { ContactForm, type ContactFormProps } from "./ContactForm";

const topicsEs: readonly SelectFieldOption[] = [
  { value: "membresia", label: "Membresía" },
  { value: "evento", label: "Evento" },
];

const topicsEn: readonly SelectFieldOption[] = [
  { value: "membership", label: "Membership" },
  { value: "event", label: "Event" },
];

/** Playground knobs; topicOptions and errors stay fixtures. */
type ContactFormPlaygroundArgs = {
  title: string;
  nameLabel: string;
  emailLabel: string;
  topicLabel: string;
  topicPlaceholder: string;
  messageLabel: string;
  consentLabel: string;
  submitLabel: string;
};

/**
 * ContactForm collects a chapter contact message.
 * The title, each label, and each validation message come from the caller.
 */
const meta = {
  title: "organisms/ContactForm",
  component: ContactForm,
  tags: ["autodocs"],
  args: {
    title: "Contacto",
    nameLabel: "Nombre",
    emailLabel: "Correo",
    topicLabel: "Motivo",
    topicPlaceholder: "Elige un motivo",
    messageLabel: "Mensaje",
    consentLabel: "Acepto que el capítulo guarde este mensaje.",
    submitLabel: "Enviar",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Section title",
    },
    nameLabel: {
      control: "text",
      description: "Name field label",
    },
    emailLabel: {
      control: "text",
      description: "Email field label",
    },
    topicLabel: {
      control: "text",
      description: "Topic field label",
    },
    topicPlaceholder: {
      control: "text",
      description: "Text shown before a topic is chosen",
    },
    messageLabel: {
      control: "text",
      description: "Message field label",
    },
    consentLabel: {
      control: "text",
      description: "Consent checkbox label",
    },
    submitLabel: {
      control: "text",
      description: "Submit button text",
    },
  },
  parameters: {
    controls: {
      include: [
        "title",
        "nameLabel",
        "emailLabel",
        "topicLabel",
        "topicPlaceholder",
        "messageLabel",
        "consentLabel",
        "submitLabel",
      ],
    },
  },
} satisfies Meta<ContactFormPlaygroundArgs>;

export default meta;

type Story = StoryObj<ContactFormPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({
    title,
    nameLabel,
    emailLabel,
    topicLabel,
    topicPlaceholder,
    messageLabel,
    consentLabel,
    submitLabel,
  }) => (
    <ContactForm
      title={title}
      nameLabel={nameLabel}
      emailLabel={emailLabel}
      topicLabel={topicLabel}
      topicPlaceholder={topicPlaceholder}
      topicOptions={topicsEs}
      messageLabel={messageLabel}
      consentLabel={consentLabel || undefined}
      submitLabel={submitLabel}
    />
  ),
};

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
  render: () => (
    <SubmitDemo
      id="contact"
      title="Contacto"
      nameLabel="Nombre"
      emailLabel="Correo"
      topicLabel="Motivo"
      topicPlaceholder="Elige un motivo"
      topicOptions={topicsEs}
      messageLabel="Mensaje"
      consentLabel="Acepto que el capítulo guarde este mensaje."
      submitLabel="Enviar"
    />
  ),
};

/** English contact form with the same fields. */
export const English: Story = {
  render: () => (
    <SubmitDemo
      id="reach"
      title="Contact"
      nameLabel="Name"
      emailLabel="Email"
      topicLabel="Topic"
      topicPlaceholder="Choose a topic"
      topicOptions={topicsEn}
      messageLabel="Message"
      consentLabel="I agree the chapter may keep this message."
      submitLabel="Send"
    />
  ),
};

/** Validation messages supplied by the caller. */
export const Invalid: Story = {
  render: () => (
    <ContactForm
      id="contact-invalid"
      title="Contacto"
      nameLabel="Nombre"
      emailLabel="Correo"
      topicLabel="Motivo"
      topicPlaceholder="Elige un motivo"
      topicOptions={topicsEs}
      messageLabel="Mensaje"
      consentLabel="Acepto que el capítulo guarde este mensaje."
      submitLabel="Enviar"
      errors={{
        name: "Escribe tu nombre.",
        email: "Escribe un correo válido.",
        topic: "Elige un motivo válido.",
        message: "Escribe un mensaje.",
        consent: "Hace falta tu consentimiento.",
      }}
    />
  ),
};
