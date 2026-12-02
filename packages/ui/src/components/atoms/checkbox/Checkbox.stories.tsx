import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../label";
import { Checkbox } from "./Checkbox";

/**
 * Checkbox chooses a boolean value.
 * It is the shadcn checkbox. The border uses the input token. The checked fill uses the primary token.
 */
const meta = {
  title: "atoms/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: {
    defaultChecked: false,
    disabled: false,
    "aria-invalid": false,
  },
  argTypes: {
    defaultChecked: {
      control: "boolean",
      description: "Initial checked state (remounts when Controls change)",
    },
    checked: {
      table: { disable: true },
    },
    disabled: {
      control: "boolean",
      description: "Disable the control",
    },
    "aria-invalid": {
      control: "boolean",
      description: "Invalid state styling",
    },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultChecked changes so the knob applies; click still toggles locally.
 */
export const Playground: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox key={String(args.defaultChecked)} id="playground" {...args} />
      <Label htmlFor="playground">Member</Label>
    </div>
  ),
};

/** A member choice. The label focuses the box. */
export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="member" />
      <Label htmlFor="member">Member</Label>
    </div>
  ),
};

/** Checked, disabled, and invalid boxes. */
export const States: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="checked" defaultChecked />
        <Label htmlFor="checked">Checked</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="disabled" disabled />
        <Label htmlFor="disabled">Disabled</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="invalid" aria-invalid />
        <Label htmlFor="invalid">Invalid</Label>
      </div>
    </div>
  ),
};
