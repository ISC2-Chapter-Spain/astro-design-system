import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../label";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";

/**
 * RadioGroup chooses one value.
 * The border and the mark use the primary token. Each item is named by a label.
 */
const meta = {
  title: "atoms/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof RadioGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Events is selected. About and Catalog are the other choices. */
export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="events" aria-label="Chapter">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="events" id="events" />
        <Label htmlFor="events">Events</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="about" id="about" />
        <Label htmlFor="about">About</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="catalog" id="catalog" />
        <Label htmlFor="catalog">Catalog</Label>
      </div>
    </RadioGroup>
  ),
};

/** Archive stays in the list and does not take selection. */
export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="events" aria-label="Chapter">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="events" id="events-enabled" />
        <Label htmlFor="events-enabled">Events</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="archive" id="archive" disabled />
        <Label htmlFor="archive">Archive</Label>
      </div>
    </RadioGroup>
  ),
};
