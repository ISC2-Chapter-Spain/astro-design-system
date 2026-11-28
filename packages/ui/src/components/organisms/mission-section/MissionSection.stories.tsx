import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MissionSection, type MissionSectionProps } from "./MissionSection";

/**
 * MissionSection is the chapter mission, its objectives, and an optional action.
 * The title, the statement, each objective, and the action come from the caller.
 */
const meta = {
  title: "organisms/MissionSection",
  component: MissionSection,
  tags: ["autodocs"],
} satisfies Meta<typeof MissionSection>;

export default meta;

type Story = StoryObj<typeof meta>;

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
  args: {
    id: "mission",
    title: "Misión",
    description: "Impulsar la ciberseguridad en España.",
    objectives: [
      { title: "Formación", text: "Cursos y talleres." },
      { title: "Comunidad", text: "Encuentros del capítulo." },
    ],
    actionLabel: "Únete",
  },
  render: (args) => <ActionDemo {...args} />,
};

/** English mission with the same action. */
export const English: Story = {
  args: {
    id: "purpose",
    title: "Mission",
    description: "Advance cybersecurity in Spain.",
    objectives: [
      { title: "Training", text: "Courses and workshops." },
      { title: "Community", text: "Chapter meetings." },
    ],
    actionLabel: "Join",
  },
  render: (args) => <ActionDemo {...args} />,
};
