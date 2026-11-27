import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./Select";

/**
 * Select chooses one value from a list.
 * It is the shadcn select. The trigger uses the input token. The panel uses the popover token.
 */
const meta = {
  title: "atoms/Select",
  component: Select,
  tags: ["autodocs"],
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A chapter choice. The trigger shows the selected label. */
export const Default: Story = {
  render: () => (
    <div className="grid w-48 gap-2">
      <Label htmlFor="chapter">Chapter</Label>
      <Select defaultValue="events">
        <SelectTrigger id="chapter">
          <SelectValue placeholder="Chapter" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="events">Events</SelectItem>
          <SelectItem value="about">About</SelectItem>
          <SelectItem value="catalog">Catalog</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

/** A disabled trigger. It stays out of the tab order. */
export const Disabled: Story = {
  render: () => (
    <Select>
      <SelectTrigger aria-label="Chapter" className="w-48" disabled>
        <SelectValue placeholder="Chapter" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="events">Events</SelectItem>
      </SelectContent>
    </Select>
  ),
};

/** A small trigger. The height is `h-8`. */
export const Small: Story = {
  render: () => (
    <Select defaultValue="events">
      <SelectTrigger aria-label="Chapter" className="w-48" size="sm">
        <SelectValue placeholder="Chapter" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="events">Events</SelectItem>
        <SelectItem value="about">About</SelectItem>
      </SelectContent>
    </Select>
  ),
};
