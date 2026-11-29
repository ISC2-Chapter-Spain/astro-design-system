import type { Meta, StoryObj } from "@storybook/react-vite";
import { DocsCatalogShell } from "./DocsCatalogShell";

/**
 * DocsCatalogShell frames the /ds catalog as header, sidebar, and main slots.
 * The shell has no catalog copy. Each region comes from the caller.
 */
const meta = {
  title: "templates/DocsCatalogShell",
  component: DocsCatalogShell,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof DocsCatalogShell>;

export default meta;

type Story = StoryObj<typeof meta>;

function SlotMark() {
  return <div className="min-h-16 w-full flex-1 bg-muted" />;
}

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
