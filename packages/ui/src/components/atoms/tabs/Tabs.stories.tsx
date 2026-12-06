import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

const fixtureTabIds = ["events", "about"] as const;

/** Playground knobs: fixture tab ids stay fixed; labels are editable text. */
type TabsPlaygroundArgs = {
  defaultValue: (typeof fixtureTabIds)[number];
  eventsLabel: string;
  aboutLabel: string;
  disableAbout: boolean;
};

/**
 * Tabs switches between panels.
 * The list uses the muted token. The selected tab uses the background token.
 */
const meta = {
  title: "atoms/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: {
    defaultValue: "events",
    eventsLabel: "Events",
    aboutLabel: "About",
    disableAbout: false,
  },
  argTypes: {
    defaultValue: {
      control: "select",
      options: [...fixtureTabIds],
      description: "Initially selected fixture tab",
    },
    eventsLabel: {
      control: "text",
      description: "Events tab label",
    },
    aboutLabel: {
      control: "text",
      description: "About tab label",
    },
    disableAbout: {
      control: "boolean",
      description: "Disable the About tab",
    },
  },
  parameters: {
    controls: {
      include: ["defaultValue", "eventsLabel", "aboutLabel", "disableAbout"],
    },
  },
} satisfies Meta<TabsPlaygroundArgs>;

export default meta;

type Story = StoryObj<TabsPlaygroundArgs>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue changes so the select knob applies.
 */
export const Playground: Story = {
  render: ({ defaultValue, eventsLabel, aboutLabel, disableAbout }) => (
    <Tabs key={defaultValue} defaultValue={defaultValue}>
      <TabsList>
        <TabsTrigger value="events">{eventsLabel}</TabsTrigger>
        <TabsTrigger value="about" disabled={disableAbout}>
          {aboutLabel}
        </TabsTrigger>
      </TabsList>
      <TabsContent value="events">Next session is open to members.</TabsContent>
      <TabsContent value="about">The chapter meets in Madrid.</TabsContent>
    </Tabs>
  ),
};

/** Events is selected. About shows the other panel. */
export const Default: Story = {
  render: () => (
    <Tabs defaultValue="events">
      <TabsList>
        <TabsTrigger value="events">Events</TabsTrigger>
        <TabsTrigger value="about">About</TabsTrigger>
      </TabsList>
      <TabsContent value="events">Next session is open to members.</TabsContent>
      <TabsContent value="about">The chapter meets in Madrid.</TabsContent>
    </Tabs>
  ),
};

/**
 * The list fills the parent and a long label wraps inside its trigger.
 * The parent is narrow on purpose so the wrap happens at any viewport.
 */
export const LongLabel: Story = {
  render: () => (
    <div className="max-w-xs">
      <Tabs defaultValue="events">
        <TabsList>
          <TabsTrigger value="events">
            Certification interest and chapter events
          </TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
        </TabsList>
        <TabsContent value="events">
          Next session is open to members.
        </TabsContent>
        <TabsContent value="about">The chapter meets in Madrid.</TabsContent>
      </Tabs>
    </div>
  ),
};

/** Archive stays in the list and does not take selection. */
export const Disabled: Story = {
  render: () => (
    <Tabs defaultValue="events">
      <TabsList>
        <TabsTrigger value="events">Events</TabsTrigger>
        <TabsTrigger value="archive" disabled>
          Archive
        </TabsTrigger>
      </TabsList>
      <TabsContent value="events">Next session is open to members.</TabsContent>
    </Tabs>
  ),
};
