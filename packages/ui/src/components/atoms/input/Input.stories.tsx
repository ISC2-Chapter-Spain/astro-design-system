import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";

const inputTypeOptions = [
  "text",
  "email",
  "password",
  "search",
  "tel",
  "url",
  "number",
  "file",
] as const;

/**
 * Input collects a single value.
 * It is the shadcn input: a native field. The border uses the input token.
 */
const meta = {
  title: "atoms/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    type: "email",
    placeholder: "Email",
    defaultValue: "",
    disabled: false,
    "aria-invalid": false,
    "aria-label": "Email",
  },
  argTypes: {
    type: {
      control: "select",
      options: [...inputTypeOptions],
      description: "Native input type",
    },
    placeholder: {
      control: "text",
      description: "Placeholder text",
    },
    defaultValue: {
      control: "text",
      description: "Initial value (remounts when Controls change)",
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
    "aria-label": { table: { disable: true } },
  },
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue changes so the knob applies.
 */
export const Playground: Story = {
  render: (args) => (
    <div className="max-w-sm">
      <Input
        key={`${String(args.defaultValue)}-${String(args.type)}`}
        {...args}
      />
    </div>
  ),
};

/** An empty email field. The placeholder is muted. */
export const Default: Story = {
  args: {
    "aria-label": "Email",
    placeholder: "Email",
    className: "max-w-sm",
  },
};

/** Empty, disabled, and invalid fields. Invalid uses the destructive border. */
export const States: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <Input aria-label="Email" placeholder="Email" />
      <Input
        aria-label="Email"
        placeholder="Email"
        disabled
        defaultValue="ada@isc2.org"
      />
      <Input
        aria-label="Email"
        placeholder="Email"
        aria-invalid
        defaultValue="not-an-email"
      />
    </div>
  ),
};

/** A file field. The button text uses the foreground token. */
export const File: Story = {
  args: {
    type: "file",
    "aria-label": "Attachment",
    className: "max-w-sm",
  },
};
