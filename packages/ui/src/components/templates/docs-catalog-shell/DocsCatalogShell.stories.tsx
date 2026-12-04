import type { Meta, StoryObj } from "@storybook/react-vite";
import { DocsCatalogShell } from "./DocsCatalogShell";

/** Playground knob; visual slots stay fixed fixtures. */
type DocsCatalogShellPlaygroundArgs = {
  mainId: string;
};

/**
 * DocsCatalogShell frames the /ds catalog as header, sidebar, and main slots.
 * The shell has no catalog copy. Each region comes from the caller.
 */
const meta = {
  title: "templates/DocsCatalogShell",
  component: DocsCatalogShell,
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
    sidebar: { table: { disable: true } },
    main: { table: { disable: true } },
    className: { table: { disable: true } },
  },
} satisfies Meta<DocsCatalogShellPlaygroundArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

function SlotMark() {
  return <div className="min-h-16 w-full flex-1 bg-muted" />;
}

/** Args-driven playground for Controls. Slot trees stay fixture blocks. */
export const Playground: Story = {
  render: ({ mainId }) => (
    <DocsCatalogShell
      id="catalog"
      mainId={mainId}
      header={<SlotMark />}
      sidebar={<SlotMark />}
      main={<SlotMark />}
    />
  ),
};

/** Header, sidebar, and main with no words in them. */
export const Empty: Story = {
  render: () => (
    <DocsCatalogShell
      id="catalog"
      mainId="content"
      header={<SlotMark />}
      sidebar={<SlotMark />}
      main={<SlotMark />}
    />
  ),
};

/** Main only. Header and sidebar stay omitted. */
export const Main: Story = {
  render: () => (
    <DocsCatalogShell id="catalog" mainId="content" main={<SlotMark />} />
  ),
};
