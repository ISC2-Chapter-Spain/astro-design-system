const missionSectionClass = [
  "w-full",
  "bg-background",
  "px-4",
  "py-10",
] as const;

export type MissionObjective = {
  /** Objective title. The caller supplies the language. */
  title: string;
  /** Objective text. The caller supplies the language. */
  text: string;
};

export type MissionSectionProps = {
  /** Id of the title. Generated when omitted. */
  id?: string;
  /** Section title. The caller supplies the language. */
  title: string;
  /** Mission statement. The caller supplies the language. */
  description: string;
  /** Objectives. The caller supplies the language. */
  objectives: readonly MissionObjective[];
  /** Action text. The caller supplies the language. */
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

/** Class string for the mission section. */
export function missionSectionVariants({
  className,
}: Pick<MissionSectionProps, "className"> = {}): string {
  return [...missionSectionClass, className]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
