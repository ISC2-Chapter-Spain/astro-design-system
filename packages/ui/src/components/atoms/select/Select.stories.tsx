import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./Select";
import type { SelectSize } from "./types";

const selectSizeOptions = [
  "default",
  "sm",
] as const satisfies readonly SelectSize[];

const fixtureValues = ["events", "about", "catalog"] as const;

/** Playground knobs around a fixed fixture option list. */
type SelectPlaygroundArgs = {
  size: SelectSize;
  disabled: boolean;
  placeholder: string;
  defaultValue: (typeof fixtureValues)[number];
  "aria-invalid": boolean;
};

/**
 * Select chooses one value from a list.
 * It is the shadcn select. The trigger uses the input token. The panel uses the popover token.
 */
const meta = {
  title: "atoms/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    size: "default",
    disabled: false,
    placeholder: "Chapter",
    defaultValue: "events",
    "aria-invalid": false,
  },
  argTypes: {
    size: {
      control: "select",
      options: [...selectSizeOptions],
      description: "Trigger footprint",
    },
    disabled: {
      control: "boolean",
      description: "Disable the trigger",
    },
    placeholder: {
      control: "text",
      description: "Placeholder when nothing is selected",
    },
    defaultValue: {
      control: "select",
      options: [...fixtureValues],
      description: "Initially selected fixture value",
    },
    "aria-invalid": {
      control: "boolean",
      description: "Invalid state styling on the trigger",
    },
  },
  parameters: {
    controls: {
      include: [
        "size",
        "disabled",
        "placeholder",
        "defaultValue",
        "aria-invalid",
      ],
    },
  },
} satisfies Meta<SelectPlaygroundArgs>;

export default meta;

type Story = StoryObj<SelectPlaygroundArgs>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue changes so the select knob applies.
 */
export const Playground: Story = {
  render: ({
    size,
    disabled,
    placeholder,
    defaultValue,
    "aria-invalid": ariaInvalid,
  }) => (
    <div className="grid w-48 gap-2">
      <Label htmlFor="playground-chapter">Chapter</Label>
      <Select key={defaultValue} defaultValue={defaultValue}>
        <SelectTrigger
          id="playground-chapter"
          size={size}
          disabled={disabled}
          aria-invalid={ariaInvalid}
        >
          <SelectValue placeholder={placeholder} />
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
