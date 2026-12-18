import type { Meta, StoryObj } from "@storybook/react-vite";
import { Image } from "./Image";

/**
 * Image renders one plain `<img>` with no wrapper.
 * `src` and `alt` are required; an empty `alt` marks a decorative image.
 * The defaults are lazy loading and async decoding, and both are overridable.
 */
const meta = {
  title: "atoms/Image",
  component: Image,
  tags: ["autodocs"],
  args: {
    src: "https://placehold.org/640x360",
    alt: "Placeholder photo",
    loading: "lazy",
    decoding: "async",
  },
  argTypes: {
    src: { control: "text", description: "Image source URL" },
    alt: {
      control: "text",
      description: "Alt text; empty marks it decorative",
    },
    loading: {
      control: "select",
      options: ["lazy", "eager"],
      description: "Native loading hint",
    },
    decoding: {
      control: "select",
      options: ["async", "sync", "auto"],
      description: "Native decoding hint",
    },
    width: { control: "number", description: "Intrinsic width in pixels" },
    height: { control: "number", description: "Intrinsic height in pixels" },
  },
  parameters: {
    controls: {
      exclude: /^(className|ref|dangerouslySetInnerHTML|on[A-Z].*)$/,
    },
  },
} satisfies Meta<typeof Image>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Args-driven playground for Controls. */
export const Playground: Story = {};

/** The default lazy, async image. */
export const Default: Story = {
  args: {
    src: "https://placehold.org/640x360",
    alt: "Placeholder photo",
  },
};

/** An above-the-fold hero loads eagerly and decodes synchronously. */
export const EagerHero: Story = {
  args: {
    src: "https://placehold.org/1280x480",
    alt: "Hero placeholder",
    loading: "eager",
    decoding: "sync",
  },
};

/** An empty alt marks the image decorative, so assistive tech skips it. */
export const Decorative: Story = {
  args: {
    src: "https://placehold.org/320x120",
    alt: "",
  },
};
