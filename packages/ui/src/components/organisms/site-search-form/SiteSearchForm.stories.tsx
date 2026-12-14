import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SiteSearchForm } from "./SiteSearchForm";
import type { SiteSearchFormProps } from "./types";

const meta = {
  title: "organisms/SiteSearchForm",
  component: SiteSearchForm,
  tags: ["autodocs"],
  args: {
    triggerLabel: "Buscar",
    closeLabel: "Cerrar",
    label: "Buscar en el capítulo",
    submitLabel: "Buscar",
    placeholder: "Eventos, páginas…",
  },
  argTypes: {
    onSearch: { table: { disable: true } },
    defaultOpen: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "triggerLabel",
        "closeLabel",
        "label",
        "submitLabel",
        "placeholder",
      ],
    },
  },
} satisfies Meta<SiteSearchFormProps>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Trigger only: the panel is closed. */
export const Closed: Story = {};

/** Panel held open by the caller, with the form and its close control. */
export const Open: Story = {
  args: { defaultOpen: true },
};

function SearchDemo(props: SiteSearchFormProps) {
  const [query, setQuery] = useState("");
  return (
    <div className="max-w-sm">
      <SiteSearchForm
        {...props}
        onSearch={(next) => {
          console.log("onSearch", next);
          setQuery(next);
        }}
      />
      <p className="mt-2 text-sm text-foreground">{query}</p>
    </div>
  );
}

/** Controlled story that logs every trimmed query the form submits. */
export const Controlled: Story = {
  render: (args) => <SearchDemo {...args} />,
};
