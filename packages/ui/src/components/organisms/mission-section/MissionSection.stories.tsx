import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MissionSection, type MissionSectionProps } from "./MissionSection";
import type { MissionObjective } from "./types";

const spanishObjectives: readonly MissionObjective[] = [
  { title: "Formación", text: "Cursos y talleres." },
  { title: "Comunidad", text: "Encuentros del capítulo." },
];

const englishObjectives: readonly MissionObjective[] = [
  { title: "Training", text: "Courses and workshops." },
  { title: "Community", text: "Chapter meetings." },
];

/** Playground knobs; objectives stay a fixed fixture. */
type MissionSectionPlaygroundArgs = {
  title: string;
  description: string;
  actionLabel: string;
};

/**
 * MissionSection is the chapter mission, its objectives, and an optional action.
 * The title, the statement, each objective, and the action come from the caller.
 */
const meta = {
  title: "organisms/MissionSection",
  component: MissionSection,
  tags: ["autodocs"],
  args: {
    title: "Misión",
    description: "Impulsar la ciberseguridad en España.",
    actionLabel: "Únete",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Section title",
    },
    description: {
      control: "text",
      description: "Mission statement",
    },
    actionLabel: {
      control: "text",
      description: "Action text (empty hides the button)",
    },
  },
  parameters: {
    controls: {
      include: ["title", "description", "actionLabel"],
    },
  },
} satisfies Meta<MissionSectionPlaygroundArgs>;

export default meta;

type Story = StoryObj<MissionSectionPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ title, description, actionLabel }) => (
    <MissionSection
      title={title}
      description={description}
      actionLabel={actionLabel || undefined}
      objectives={spanishObjectives}
    />
  ),
};

function ActionDemo(props: MissionSectionProps) {
  const [pressed, setPressed] = useState("");
  return (
    <div>
      <MissionSection
        {...props}
        onAction={() => {
          setPressed(props.actionLabel ?? "");
        }}
      />
      <p className="mt-2 text-sm text-foreground">{pressed}</p>
    </div>
  );
}

/** Spanish mission. A click prints the action label. */
export const Default: Story = {
  render: () => (
    <ActionDemo
      id="mission"
      title="Misión"
      description="Impulsar la ciberseguridad en España."
      objectives={spanishObjectives}
      actionLabel="Únete"
    />
  ),
};

/** English mission with the same action. */
export const English: Story = {
  render: () => (
    <ActionDemo
      id="purpose"
      title="Mission"
      description="Advance cybersecurity in Spain."
      objectives={englishObjectives}
      actionLabel="Join"
    />
  ),
};
