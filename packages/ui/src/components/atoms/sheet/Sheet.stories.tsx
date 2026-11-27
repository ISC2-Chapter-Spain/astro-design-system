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

/**
 * Sheet slides a dialog in from one edge.
 * The panel uses the background token. The page behind it uses the foreground token.
 */
const meta = {
  title: "atoms/Sheet",
  component: Sheet,
  tags: ["autodocs"],
} satisfies Meta<typeof Sheet>;

export default meta;

type Story = StoryObj<typeof meta>;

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
