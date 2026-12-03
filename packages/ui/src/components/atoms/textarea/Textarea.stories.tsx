import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../label";
import { Textarea } from "./Textarea";

/**
 * Textarea collects a multiline value.
 * It is the shadcn textarea: a native field. The border uses the input token.
 */
const meta = {
  title: "atoms/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: {
    placeholder: "Note",
    defaultValue: "The chapter meets in Madrid.",
    rows: 3,
    disabled: false,
    "aria-invalid": false,
  },
  argTypes: {
    placeholder: {
      control: "text",
      description: "Placeholder text",
    },
    defaultValue: {
      control: "text",
      description: "Initial value (remounts when Controls change)",
    },
    rows: {
      control: { type: "number", min: 1, max: 20, step: 1 },
      description: "Visible row count",
    },
    disabled: {
      control: "boolean",
      description: "Disable the field",
    },
    "aria-invalid": {
      control: "boolean",
      description: "Invalid state styling",
    },
    value: { table: { disable: true } },
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue or rows change so those knobs apply.
 */
export const Playground: Story = {
  render: (args) => (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="playground-note">Note</Label>
      <Textarea
        key={`${String(args.defaultValue)}-${String(args.rows)}`}
        id="playground-note"
        {...args}
      />
    </div>
  ),
};

/** A note with a label. The placeholder is muted. */
export const Default: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="note">Note</Label>
      <Textarea
        id="note"
        placeholder="Note"
        defaultValue="The chapter meets in Madrid."
      />
    </div>
  ),
};

/** Empty, disabled, and invalid fields. Invalid uses the destructive border. */
export const States: Story = {
  render: () => (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Textarea aria-label="Note" placeholder="Note" />
      <Textarea
        aria-label="Note"
        placeholder="Note"
        disabled
        defaultValue="The chapter meets in Madrid."
      />
      <Textarea
        aria-label="Note"
        placeholder="Note"
        aria-invalid
        defaultValue="Too short."
      />
    </div>
  ),
};
