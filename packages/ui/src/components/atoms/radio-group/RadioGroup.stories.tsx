import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "../label";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";

const fixtureValues = ["events", "about", "catalog"] as const;

/** Playground knobs: fixture values stay fixed; labels are editable text. */
type RadioGroupPlaygroundArgs = {
  defaultValue: (typeof fixtureValues)[number];
  disabled: boolean;
  eventsLabel: string;
  aboutLabel: string;
  catalogLabel: string;
};

/**
 * RadioGroup chooses one value.
 * The border and the mark use the primary token. Each item is named by a label.
 */
const meta = {
  title: "atoms/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  args: {
    defaultValue: "events",
    disabled: false,
    eventsLabel: "Events",
    aboutLabel: "About",
    catalogLabel: "Catalog",
  },
  argTypes: {
    defaultValue: {
      control: "select",
      options: [...fixtureValues],
      description: "Initially selected fixture value",
    },
    disabled: {
      control: "boolean",
      description: "Disable the whole group",
    },
    eventsLabel: {
      control: "text",
      description: "Label for the events option",
    },
    aboutLabel: {
      control: "text",
      description: "Label for the about option",
    },
    catalogLabel: {
      control: "text",
      description: "Label for the catalog option",
    },
  },
  parameters: {
    controls: {
      include: [
        "defaultValue",
        "disabled",
        "eventsLabel",
        "aboutLabel",
        "catalogLabel",
      ],
    },
  },
} satisfies Meta<RadioGroupPlaygroundArgs>;

export default meta;

type Story = StoryObj<RadioGroupPlaygroundArgs>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue changes so the select knob applies.
 */
export const Playground: Story = {
  render: ({
    defaultValue,
    disabled,
    eventsLabel,
    aboutLabel,
    catalogLabel,
  }) => (
    <RadioGroup
      key={defaultValue}
      defaultValue={defaultValue}
      disabled={disabled}
      aria-label="Chapter"
    >
      <div className="flex items-center gap-2">
        <RadioGroupItem value="events" id="playground-events" />
        <Label htmlFor="playground-events">{eventsLabel}</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="about" id="playground-about" />
        <Label htmlFor="playground-about">{aboutLabel}</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="catalog" id="playground-catalog" />
        <Label htmlFor="playground-catalog">{catalogLabel}</Label>
      </div>
    </RadioGroup>
  ),
};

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
