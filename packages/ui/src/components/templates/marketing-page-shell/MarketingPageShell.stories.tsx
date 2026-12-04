import type { Meta, StoryObj } from "@storybook/react-vite";
import { MarketingPageShell } from "./MarketingPageShell";

/** Playground knob; visual slots stay fixed fixtures. */
type MarketingPageShellPlaygroundArgs = {
  mainId: string;
};

/**
 * MarketingPageShell frames a marketing page as header, main, and footer slots.
 * The shell has no chapter copy. Each region comes from the caller.
 */
const meta = {
  title: "templates/MarketingPageShell",
  component: MarketingPageShell,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    controls: {
      include: ["mainId"],
    },
  },
  args: {
    mainId: "content",
  },
  argTypes: {
    mainId: {
      control: "text",
      description: "Id of the main landmark",
    },
    id: { table: { disable: true } },
    header: { table: { disable: true } },
    main: { table: { disable: true } },
    footer: { table: { disable: true } },
    className: { table: { disable: true } },
  },
} satisfies Meta<MarketingPageShellPlaygroundArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

function SlotMark() {
  return <div className="min-h-16 w-full flex-1 bg-muted" />;
}

/** Args-driven playground for Controls. Slot trees stay fixture blocks. */
export const Playground: Story = {
  render: ({ mainId }) => (
    <MarketingPageShell
      id="page"
      mainId={mainId}
      header={<SlotMark />}
      main={<SlotMark />}
      footer={<SlotMark />}
    />
  ),
};

/** Header, main, and footer with no words in them. */
export const Empty: Story = {
  render: () => (
    <MarketingPageShell
      id="page"
      mainId="content"
      header={<SlotMark />}
      main={<SlotMark />}
      footer={<SlotMark />}
    />
  ),
};

/** Main only. Header and footer stay omitted. */
export const Main: Story = {
  render: () => (
    <MarketingPageShell id="page" mainId="content" main={<SlotMark />} />
  ),
};
