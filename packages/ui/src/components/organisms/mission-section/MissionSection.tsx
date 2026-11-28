import { useId } from "react";
import { Button } from "../../atoms/button";
import { Stack } from "../../particles/stack";
import { type MissionSectionProps, missionSectionVariants } from "./types";

/**
 * Shows the chapter mission, its objectives, and an optional action.
 * The title, the statement, each objective, and the action come from the caller.
 * The section does not submit a form.
 */
export function MissionSection({
  id,
  title,
  description,
  objectives,
  actionLabel,
  onAction,
  className,
}: MissionSectionProps) {
  const generatedId = useId();
  const titleId = id ?? generatedId;
  return (
    <section
      data-slot="mission-section"
      aria-labelledby={titleId}
      className={missionSectionVariants({ className })}
    >
      <Stack gap={4}>
        <h2 id={titleId} className="text-xl font-semibold text-foreground">
          {title}
        </h2>
        <p className="text-sm text-foreground">{description}</p>
        {objectives.length > 0 ? (
          <ul className="list-disc space-y-4 pl-5">
            {objectives.map((objective) => (
              <li key={objective.title}>
                <Stack gap={1}>
                  <h3 className="text-sm font-semibold text-foreground">
                    {objective.title}
                  </h3>
                  <p className="text-sm text-foreground">{objective.text}</p>
                </Stack>
              </li>
            ))}
          </ul>
        ) : null}
        {actionLabel !== undefined ? (
          <Button type="button" onClick={onAction}>
            {actionLabel}
          </Button>
        ) : null}
      </Stack>
    </section>
  );
}
