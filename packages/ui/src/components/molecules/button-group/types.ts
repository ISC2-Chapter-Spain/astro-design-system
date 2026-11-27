import type { ButtonVariant } from "../../atoms/button";

const buttonGroupClass = ["w-fit"] as const;

/** One action in the group. The label comes from the caller. */
export type ButtonGroupAction = {
  label: string;
  variant?: ButtonVariant;
  disabled?: boolean;
  onClick?: () => void;
};

export type ButtonGroupProps = {
  /** Accessible name for the group. The caller supplies the language. */
  label: string;
  actions: readonly ButtonGroupAction[];
  className?: string;
};

/** Class string for the action group. */
export function buttonGroupVariants({
  className,
}: Pick<ButtonGroupProps, "className"> = {}): string {
  return [...buttonGroupClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
