import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { HomeBanner, type HomeBannerProps } from "./HomeBanner";

const placeholderImage =
  "https://placehold.org/900x1200/0a0a0a/ffffff?text=Hero";

/**
 * HomeBanner is the chapter homepage hero. It shows a media column, an
 * optional eyebrow, the page headline, its description, and two actions.
 * The image source and every string come from the caller.
 */
const meta = {
  title: "organisms/HomeBanner",
  component: HomeBanner,
  tags: ["autodocs"],
  args: {
    eyebrow: "Cyber Resilience Starts Here",
    title: "Capítulo de España",
    description: "Formación y comunidad.",
    imageSrc: placeholderImage,
    imageAlt: "Miembros del capítulo en un evento",
    actionLabel: "Ver eventos",
    secondaryLabel: "Contacto",
  },
  argTypes: {
    eyebrow: {
      control: "text",
      description: "Small label above the headline",
    },
    title: {
      control: "text",
      description: "Page headline",
    },
    description: {
      control: "text",
      description: "Supporting plain text",
    },
    imageSrc: {
      control: "text",
      description: "Image source (empty hides the media column)",
    },
    imageAlt: {
      control: "text",
      description: "Image alternative text (empty marks it decorative)",
    },
    actionLabel: {
      control: "text",
      description: "Primary action text",
    },
    actionHref: {
      control: "text",
      description: "Primary action destination (empty renders a button)",
    },
    secondaryLabel: {
      control: "text",
      description: "Second action text (empty hides it)",
    },
    secondaryHref: {
      control: "text",
      description: "Second action destination (empty renders a button)",
    },
    onAction: { table: { disable: true } },
    onSecondary: { table: { disable: true } },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "eyebrow",
        "title",
        "description",
        "imageSrc",
        "imageAlt",
        "actionLabel",
        "actionHref",
        "secondaryLabel",
        "secondaryHref",
      ],
    },
  },
} satisfies Meta<typeof HomeBanner>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({
    secondaryLabel,
    imageSrc,
    actionHref,
    secondaryHref,
    ...args
  }) => (
    <HomeBanner
      {...args}
      imageSrc={imageSrc || undefined}
      actionHref={actionHref || undefined}
      secondaryLabel={secondaryLabel || undefined}
      secondaryHref={secondaryHref || undefined}
    />
  ),
};

function ActionDemo(props: HomeBannerProps) {
  const [pressed, setPressed] = useState("");
  return (
    <div>
      <HomeBanner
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

/** Spanish homepage hero with the portrait placeholder image. */
export const Default: Story = {
  args: {
    id: "hero",
  },
  render: (args) => <ActionDemo {...args} />,
};

/** An empty alt marks the image decorative; it has no accessible name. */
export const DecorativeImage: Story = {
  args: {
    id: "hero-decorative",
    imageAlt: "",
  },
};

/** Without a source the banner renders the text column alone. */
export const NoImage: Story = {
  args: {
    id: "hero-text",
    imageSrc: "",
    imageAlt: "",
  },
};

/** Long headline and description stay inside the clamped regions. */
export const LongText: Story = {
  args: {
    id: "hero-long",
    title:
      "Build a cybersecurity career with the chapter that keeps learning together across every city",
    description:
      "Employers trust ISC2 certifications because they prove the knowledge and hands-on judgment a security team needs. The Spanish chapter gathers members for study sessions, mentoring, and local events so the preparation does not stop at the exam.",
  },
};

/** Actions with destinations render anchors instead of buttons. */
export const LinkActions: Story = {
  args: {
    id: "hero-links",
    actionHref: "#certifications",
    secondaryHref: "#training",
  },
};

/** Narrow viewport gallery: media stacks above the text column. */
export const Mobile: Story = {
  globals: { viewport: { value: "mobile1" } },
};

/** Small viewport gallery: two columns, media takes about a third of the row. */
export const Small: Story = {
  globals: { viewport: { value: "mobile2" } },
};

/** Medium viewport gallery: the media uses its portrait aspect ratio. */
export const Medium: Story = {
  globals: { viewport: { value: "tablet" } },
};

/** Wide viewport gallery: wide gutters and the display headline step. */
export const Wide: Story = {
  globals: { viewport: { value: "desktop" } },
};
