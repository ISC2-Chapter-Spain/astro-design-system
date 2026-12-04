import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { HeroBanner, type HeroBannerProps } from "./HeroBanner";

/**
 * HeroBanner is the chapter homepage introduction and its actions.
 * The title, the supporting text, and each action come from the caller.
 */
const meta = {
  title: "organisms/HeroBanner",
  component: HeroBanner,
  tags: ["autodocs"],
  args: {
    title: "Capítulo de España",
    description: "Formación y comunidad.",
    actionLabel: "Ver eventos",
    secondaryLabel: "Contacto",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Banner title",
    },
    description: {
      control: "text",
      description: "Supporting text",
    },
    actionLabel: {
      control: "text",
      description: "Primary action text",
    },
    secondaryLabel: {
      control: "text",
      description: "Second action text (empty hides it)",
    },
    onAction: { table: { disable: true } },
    onSecondary: { table: { disable: true } },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: ["title", "description", "actionLabel", "secondaryLabel"],
    },
  },
} satisfies Meta<typeof HeroBanner>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ secondaryLabel, ...args }) => (
    <HeroBanner {...args} secondaryLabel={secondaryLabel || undefined} />
  ),
};

function ActionDemo(props: HeroBannerProps) {
  const [pressed, setPressed] = useState("");
  return (
    <div>
      <HeroBanner
        {...props}
        onAction={() => {
          setPressed(props.actionLabel);
        }}
        onSecondary={() => {
          setPressed(props.secondaryLabel ?? "");
        }}
      />
      <p className="mt-2 text-sm text-foreground">{pressed}</p>
    </div>
  );
}

/** Spanish homepage introduction. A click prints the action label. */
export const Default: Story = {
  args: {
    id: "hero",
    title: "Capítulo de España",
    description: "Formación y comunidad.",
    actionLabel: "Ver eventos",
    secondaryLabel: "Contacto",
  },
  render: (args) => <ActionDemo {...args} />,
};

/** English homepage introduction with the same actions. */
export const English: Story = {
  args: {
    id: "intro",
    title: "Meet the chapter",
    description: "Training and community.",
    actionLabel: "View events",
    secondaryLabel: "Contact",
  },
  render: (args) => <ActionDemo {...args} />,
};
