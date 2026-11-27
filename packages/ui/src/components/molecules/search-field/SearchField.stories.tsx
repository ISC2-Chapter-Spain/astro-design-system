import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SearchField, type SearchFieldProps } from "./SearchField";

/**
 * SearchField collects a chapter query.
 * The label, the placeholder, and the button text come from the caller.
 */
const meta = {
  title: "molecules/SearchField",
  component: SearchField,
  tags: ["autodocs"],
} satisfies Meta<typeof SearchField>;

export default meta;

type Story = StoryObj<typeof meta>;

function SearchDemo(props: SearchFieldProps) {
  const [query, setQuery] = useState("");
  return (
    <div className="max-w-sm">
      <SearchField {...props} onSearch={setQuery} />
      <p className="mt-2 text-sm text-foreground">{query}</p>
    </div>
  );
}

/** Spanish copy for the chapter header. */
export const Default: Story = {
  args: {
    id: "chapter-search",
    label: "Buscar",
    placeholder: "Eventos, páginas…",
    submitLabel: "Buscar",
  },
  render: (args) => <SearchDemo {...args} />,
};

/** English copy for the same field. */
export const English: Story = {
  args: {
    id: "chapter-search-en",
    label: "Search",
    placeholder: "Events, pages…",
    submitLabel: "Search",
  },
  render: (args) => <SearchDemo {...args} />,
};

/** A search that cannot be used. */
export const Disabled: Story = {
  args: {
    id: "chapter-search-disabled",
    label: "Buscar",
    placeholder: "Eventos, páginas…",
    submitLabel: "Buscar",
    disabled: true,
  },
};
