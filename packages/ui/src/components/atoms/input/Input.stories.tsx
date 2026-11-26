import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./Input";

/**
 * Input collects a single value.
 * It is the shadcn input: a native field. The border uses the input token.
 */
const meta = {
  title: "atoms/Input",
  component: Input,
  tags: ["autodocs"],
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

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
