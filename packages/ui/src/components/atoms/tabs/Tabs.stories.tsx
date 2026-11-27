import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

/**
 * Tabs switches between panels.
 * The list uses the muted token. The selected tab uses the background token.
 */
const meta = {
  title: "atoms/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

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
