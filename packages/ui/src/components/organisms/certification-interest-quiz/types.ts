import type { QuizStepOption } from "../../molecules/quiz-step";

const certificationInterestQuizClass = [
  "w-full",
  "bg-background",
  "px-4",
  "py-10",
] as const;

export type CertificationInterestStep = {
  /** Stable id for this question. Returned with the answer. */
  id: string;
  /** Question text. The caller supplies the language. */
  question: string;
  options: readonly QuizStepOption[];
  /** Extra guidance. The caller supplies the language. */
  hint?: string;
};

export type CertificationInterestAnswer = {
  id: string;
  value: string;
};

export type CertificationInterestQuizProps = {
  /** Id of the title. Generated when omitted. */
  id?: string;
  /** Section title. The caller supplies the language. */
  title: string;
  /** Questions, in order. The caller supplies the language. */
  steps: readonly CertificationInterestStep[];
  /** Continue text. The caller supplies the language. */
  actionLabel: string;
  /** Last-step text. The caller supplies the language. */
  finishLabel: string;
  /** Progress text. The caller supplies the language. */
  progressLabel?: (current: number, total: number) => string;
  /** Heading shown after the last answer. The caller supplies the language. */
  resultTitle: string;
  /** Text shown after the last answer. The caller supplies the language. */
  resultText: string;
  onComplete?: (answers: readonly CertificationInterestAnswer[]) => void;
  className?: string;
};

/** Class string for the certification quiz. */
export function certificationInterestQuizVariants({
  className,
}: Pick<CertificationInterestQuizProps, "className"> = {}): string {
  return [...certificationInterestQuizClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
