import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import type { SearchGuidanceProps } from "../../molecules/search-guidance/types";
import { SiteSearch } from "./SiteSearch";
import type { SiteSearchProps } from "./types";

const guidance: SearchGuidanceProps = {
  tipsLabel: "Try The Following",
  tips: ["Check your spelling and try again."],
  recommendedLabel: "ISC2 Recommends",
  recommended: [{ label: "ISC2 Certifications", href: "/certifications" }],
  quickLabel: "Quick Access",
  quickLinks: [{ label: "My Courses", href: "/courses" }],
};

/**
 * SiteSearch is the header search panel: the search form row over the
 * always-visible SearchGuidance columns. It spans the header width, overlays
 * the page below the header, and closes on an outside press, Escape, or a
 * route change. It renders no close button.
 */
const meta = {
  title: "organisms/SiteSearch",
  component: SiteSearch,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    placeholder: "Search ISC2...",
    submitLabel: "Search",
    clearLabel: "Clear search query",
    action: "/search",
    guidanceItems: guidance,
  },
  argTypes: {
    placeholder: { control: "text" },
    submitLabel: { control: "text" },
    clearLabel: { control: "text" },
    initialQuery: { control: "text" },
  },
} satisfies Meta<typeof SiteSearch>;

export default meta;

type Story = StoryObj<typeof SiteSearch>;

function SearchPanelDemo(props: SiteSearchProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(props.open ?? false);
  return (
    <div className="min-h-96 bg-background text-foreground">
      <header className="relative">
        <div className="flex h-20 items-center justify-between border-b border-border px-6">
          <span className="text-sm font-medium">ISC2 Chapter Spain</span>
          <button
            ref={triggerRef}
            type="button"
            data-slot="site-search-demo-trigger"
            className="rounded-md px-3 py-2 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            onClick={() => {
              setOpen((value) => !value);
            }}
          >
            Search
          </button>
        </div>
        <SiteSearch
          {...props}
          open={open}
          onOpenChange={setOpen}
          triggerRef={triggerRef}
        />
      </header>
      <main>
        <p className="px-6 py-10 text-sm">
          Page content stays below the header and under the open panel.
        </p>
      </main>
    </div>
  );
}

/** The default state: the panel is hidden with display none. */
export const Closed: Story = {
  render: (args) => <SearchPanelDemo {...args} />,
};

/** The open panel with the empty form and the always-visible guidance. */
export const Open: Story = {
  args: {
    open: true,
  },
  render: (args) => <SearchPanelDemo {...args} />,
};

/** The open panel with focus in the search input. */
export const FocusInInput: Story = {
  args: {
    open: true,
  },
  render: (args) => <SearchPanelDemo {...args} />,
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLInputElement>('input[name="q"]')?.focus();
  },
};

/** The open panel with a non-empty query: the clear button appears and guidance stays visible. */
export const OpenWithQuery: Story = {
  args: {
    open: true,
    initialQuery: "ISC2",
  },
  render: (args) => <SearchPanelDemo {...args} />,
};
