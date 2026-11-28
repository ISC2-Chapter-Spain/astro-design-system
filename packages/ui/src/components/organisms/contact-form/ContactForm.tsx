import type { FormEvent } from "react";
import { useId, useState } from "react";
import { Button } from "../../atoms/button";
import { CheckboxField } from "../../molecules/checkbox-field";
import { InputField } from "../../molecules/input-field";
import { SelectField } from "../../molecules/select-field";
import { TextareaField } from "../../molecules/textarea-field";
import { Stack } from "../../particles/stack";
import { type ContactFormProps, contactFormVariants } from "./types";

/**
 * Collects a chapter contact message.
 * The title, each label, and each validation message come from the caller.
 * Submit hands the values to the caller. The form does not send them.
 */
export function ContactForm({
  id,
  title,
  nameLabel,
  emailLabel,
  topicLabel,
  topicPlaceholder,
  topicOptions,
  messageLabel,
  consentLabel,
  errors,
  submitLabel,
  onSubmit,
  className,
}: ContactFormProps) {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit?.({
      name,
      email,
      topic,
      message,
      consent: consentLabel ? consent : false,
    });
  }

  return (
    <section
      data-slot="contact-form"
      aria-labelledby={titleId}
      className={contactFormVariants({ className })}
    >
      <Stack gap={4} className="max-w-lg">
        <h2 id={titleId} className="text-xl font-semibold text-foreground">
          {title}
        </h2>
        <form onSubmit={handleSubmit}>
          <Stack gap={4}>
            <InputField
              id={`${titleId}-name`}
              name="name"
              label={nameLabel}
              value={name}
              error={errors?.name}
              onValueChange={setName}
            />
            <InputField
              id={`${titleId}-email`}
              name="email"
              type="email"
              label={emailLabel}
              value={email}
              error={errors?.email}
              onValueChange={setEmail}
            />
            <SelectField
              id={`${titleId}-topic`}
              name="topic"
              label={topicLabel}
              placeholder={topicPlaceholder}
              options={topicOptions}
              value={topic === "" ? undefined : topic}
              error={errors?.topic}
              onValueChange={setTopic}
            />
            <TextareaField
              id={`${titleId}-message`}
              name="message"
              label={messageLabel}
              rows={4}
              value={message}
              error={errors?.message}
              onValueChange={setMessage}
            />
            {consentLabel ? (
              <CheckboxField
                id={`${titleId}-consent`}
                name="consent"
                label={consentLabel}
                checked={consent}
                error={errors?.consent}
                onCheckedChange={setConsent}
              />
            ) : null}
            <Button type="submit">{submitLabel}</Button>
          </Stack>
        </form>
      </Stack>
    </section>
  );
}
