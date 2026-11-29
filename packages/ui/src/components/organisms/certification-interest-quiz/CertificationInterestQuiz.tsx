import { useEffect, useId, useRef, useState } from "react";
import { QuizStep } from "../../molecules/quiz-step";
import { Stack } from "../../particles/stack";
import {
  type CertificationInterestAnswer,
  type CertificationInterestQuizProps,
  certificationInterestQuizVariants,
} from "./types";

/**
 * Walks a certification interest quiz one question at a time.
 * The title, each question, and the result come from the caller.
 * The last answer calls onComplete. The quiz does not store the answers.
 */
export function CertificationInterestQuiz({
  id,
  title,
  steps,
  actionLabel,
  finishLabel,
  progressLabel,
  resultTitle,
  resultText,
  onComplete,
  className,
}: CertificationInterestQuizProps) {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  const regionRef = useRef<HTMLElement>(null);
  const pendingFocus = useRef(false);
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const step = steps[index];
  const isLast = index === steps.length - 1;

  useEffect(() => {
    if (!pendingFocus.current) {
      return;
    }
    pendingFocus.current = false;
    const target = done
      ? regionRef.current?.querySelector<HTMLElement>("[data-quiz-result]")
      : regionRef.current?.querySelector<HTMLElement>("[role='radio']");
    target?.focus();
  }, [done, index]);

  function advance(value: string) {
    if (!step) {
      return;
    }
    const nextAnswers = { ...answers, [step.id]: value };
    setAnswers(nextAnswers);
    pendingFocus.current = true;
    if (isLast) {
      const completed: CertificationInterestAnswer[] = steps.map((item) => ({
        id: item.id,
        value: nextAnswers[item.id] ?? "",
      }));
      setDone(true);
      onComplete?.(completed);
      return;
    }
    setIndex(index + 1);
  }

  return (
    <section
      ref={regionRef}
      data-slot="certification-interest-quiz"
      aria-labelledby={titleId}
      className={certificationInterestQuizVariants({ className })}
    >
      <Stack gap={4} className="max-w-lg">
        <h2 id={titleId} className="text-xl font-semibold text-foreground">
          {title}
        </h2>
        {progressLabel && step && !done ? (
          <p className="text-sm text-foreground">
            {progressLabel(index + 1, steps.length)}
          </p>
        ) : null}
        {step && !done ? (
          <QuizStep
            key={step.id}
            id={`${titleId}-${step.id}`}
            name={step.id}
            question={step.question}
            options={step.options}
            hint={step.hint}
            actionLabel={isLast ? finishLabel : actionLabel}
            value={answers[step.id] ?? ""}
            onValueChange={(value) => {
              setAnswers((current) => ({ ...current, [step.id]: value }));
            }}
            onContinue={advance}
          />
        ) : null}
        {done ? (
          <Stack gap={2}>
            <h3
              tabIndex={-1}
              data-quiz-result=""
              className="text-lg font-semibold text-foreground"
            >
              {resultTitle}
            </h3>
            <p className="text-sm text-foreground">{resultText}</p>
          </Stack>
        ) : null}
      </Stack>
    </section>
  );
}
