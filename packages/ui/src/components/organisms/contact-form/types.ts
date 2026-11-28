import type { SelectFieldOption } from "../../molecules/select-field";

const contactFormClass = ["w-full", "bg-background", "px-4", "py-10"] as const;

export type ContactFormValues = {
  name: string;
  email: string;
  topic: string;
  message: string;
  consent: boolean;
};

export type ContactFormErrors = {
  /** Shown under the name field. The caller supplies the language. */
  name?: string;
  /** Shown under the email field. The caller supplies the language. */
  email?: string;
  /** Shown under the topic field. The caller supplies the language. */
  topic?: string;
  /** Shown under the message field. The caller supplies the language. */
  message?: string;
  /** Shown under the consent field. The caller supplies the language. */
  consent?: string;
};

export type ContactFormProps = {
  /** Id of the title. Generated when omitted. */
  id?: string;
  /** Section title. The caller supplies the language. */
  title: string;
  /** Name field label. The caller supplies the language. */
  nameLabel: string;
  /** Email field label. The caller supplies the language. */
  emailLabel: string;
  /** Topic field label. The caller supplies the language. */
  topicLabel: string;
  /** Text shown before a topic is chosen. The caller supplies the language. */
  topicPlaceholder?: string;
  topicOptions: readonly SelectFieldOption[];
  /** Message field label. The caller supplies the language. */
  messageLabel: string;
  /** Consent label. The checkbox is omitted when this is absent. */
  consentLabel?: string;
  /** Validation messages. The caller supplies the language. */
  errors?: ContactFormErrors;
  /** Submit button text. The caller supplies the language. */
  submitLabel: string;
  onSubmit?: (values: ContactFormValues) => void;
  className?: string;
};

/** Class string for the contact form. */
export function contactFormVariants({
  className,
}: Pick<ContactFormProps, "className"> = {}): string {
  return [...contactFormClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
