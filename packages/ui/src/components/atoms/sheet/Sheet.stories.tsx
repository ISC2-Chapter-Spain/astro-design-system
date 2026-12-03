import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./Sheet";
import type { SheetSide } from "./types";

const sheetSideOptions = [
  "top",
  "bottom",
  "left",
  "right",
] as const satisfies readonly SheetSide[];

/** Playground knobs map to compound Sheet slots as simple strings. */
type SheetPlaygroundArgs = {
  side: SheetSide;
  title: string;
  description: string;
  defaultOpen: boolean;
};

/**
 * Sheet slides a dialog in from one edge.
 * The panel uses the background token. The page behind it uses the foreground token.
 */
const meta = {
  title: "atoms/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  args: {
    side: "right",
    title: "Chapter",
    description: "The chapter meets in Madrid.",
    defaultOpen: false,
  },
  argTypes: {
    side: {
      control: "select",
      options: [...sheetSideOptions],
      description: "Edge the panel slides from",
    },
    title: {
      control: "text",
      description: "Sheet title",
    },
    description: {
      control: "text",
      description: "Sheet description",
    },
    defaultOpen: {
      control: "boolean",
      description: "Open the sheet on load (remounts when Controls change)",
    },
  },
  parameters: {
    controls: {
      include: ["side", "title", "description", "defaultOpen"],
    },
  },
} satisfies Meta<SheetPlaygroundArgs>;

export default meta;

type Story = StoryObj<SheetPlaygroundArgs>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultOpen changes so the knob applies.
 */
export const Playground: Story = {
  render: ({ side, title, description, defaultOpen }) => (
    <Sheet key={String(defaultOpen)} defaultOpen={defaultOpen}>
      <SheetTrigger asChild>
        <Button type="button">Menu</Button>
      </SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description ? (
            <SheetDescription>{description}</SheetDescription>
          ) : null}
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
};

/** Menu opens from the right. The close control is named Close. */
export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button type="button">Menu</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Chapter</SheetTitle>
          <SheetDescription>The chapter meets in Madrid.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
};

/** The same panel opens from the left edge. */
export const Left: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button type="button">Menu</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Chapter</SheetTitle>
          <SheetDescription>The chapter meets in Madrid.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
};
