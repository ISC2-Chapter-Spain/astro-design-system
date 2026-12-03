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
  args: {
    label: "Buscar",
    submitLabel: "Buscar",
    placeholder: "Eventos, páginas…",
    defaultValue: "",
    disabled: false,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Accessible name for the field",
    },
    submitLabel: {
      control: "text",
      description: "Submit button text",
    },
    placeholder: {
      control: "text",
      description: "Placeholder text",
    },
    defaultValue: {
      control: "text",
      description: "Initial query (remounts when Controls change)",
    },
    disabled: {
      control: "boolean",
      description: "Disable the field",
    },
    value: { table: { disable: true } },
    onValueChange: { table: { disable: true } },
    onSearch: { table: { disable: true } },
    id: { table: { disable: true } },
    name: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "label",
        "submitLabel",
        "placeholder",
        "defaultValue",
        "disabled",
      ],
    },
  },
} satisfies Meta<typeof SearchField>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Args-driven playground for Controls.
 * Remount when defaultValue changes so the knob applies.
 */
export const Playground: Story = {
  render: ({ defaultValue, ...args }) => (
    <div className="max-w-sm">
      <SearchField
        key={String(defaultValue)}
        {...args}
        defaultValue={defaultValue}
      />
    </div>
  ),
};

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
