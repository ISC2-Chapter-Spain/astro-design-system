import { Button } from "../../atoms/button";
import { Stack } from "../../particles/stack";
import { type ButtonGroupProps, buttonGroupVariants } from "./types";

/**
 * Groups related chapter actions.
 * Each label comes from the caller.
 * The group does not open a menu.
 */
export function ButtonGroup({ label, actions, className }: ButtonGroupProps) {
  return (
    <Stack
      direction="row"
      gap={2}
      role="group"
      aria-label={label}
      data-slot="button-group"
      className={buttonGroupVariants({ className })}
    >
      {actions.map((action, index) => (
        <Button
          key={`${action.label}-${index}`}
          type="button"
          variant={action.variant}
          disabled={action.disabled}
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      ))}
    </Stack>
  );
}
