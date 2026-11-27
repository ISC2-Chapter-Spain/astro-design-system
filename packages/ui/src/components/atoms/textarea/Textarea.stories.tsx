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
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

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
