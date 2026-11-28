export type QuizStepOption = {
  /** Value submitted with the question. */
  value: string;
  /** Choice text. The caller supplies the language. */
  label: string;
  disabled?: boolean;
};

export type QuizStepProps = {
  /** Id shared by the question, the choices, the hint, and the error. Generated when omitted. */
  id?: string;
  /** Radio group name. */
  name?: string;
  /** Question text. The caller supplies the language. */
  question: string;
  options: readonly QuizStepOption[];
  /** Extra guidance. The caller supplies the language. */
  hint?: string;
  /** Validation message. The caller supplies the language. */
  error?: string;
  /** Continue button text. The caller supplies the language. */
  actionLabel: string;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  /** Called with the current choice when continue is pressed. */
  onContinue?: (value: string) => void;
  disabled?: boolean;
  className?: string;
};

const quizStepClass = ["w-full"] as const;

/** Class string for one quiz question. */
export function quizStepVariants({
  className,
}: Pick<QuizStepProps, "className"> = {}): string {
  return [...quizStepClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
