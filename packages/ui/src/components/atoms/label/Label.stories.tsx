import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "../input";
import { Label } from "./Label";

/**
 * Label names a control.
 * It is the shadcn label. `htmlFor` points at the field id. Text uses the foreground token.
 */
const meta = {
  title: "atoms/Label",
  component: Label,
  tags: ["autodocs"],
} satisfies Meta<typeof Label>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A label above an email field. Clicking the label focuses the field. */
export const Default: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" placeholder="ada@isc2.org" />
    </div>
  ),
};

/**
 * A disabled field. The input is first in the DOM and has `peer`, so the label fades.
 * The column is reversed so the label still sits above the field.
 */
export const Disabled: Story = {
  render: () => (
    <div className="flex w-64 flex-col-reverse gap-2">
      <Input id="email" className="peer" disabled defaultValue="ada@isc2.org" />
      <Label htmlFor="email">Email</Label>
    </div>
  ),
};
