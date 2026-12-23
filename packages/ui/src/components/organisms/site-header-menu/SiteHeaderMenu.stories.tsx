import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SiteHeaderIconSubmenu } from "../../molecules/site-header-icon-submenu";
import { SiteHeaderImageCta } from "../../molecules/site-header-image-cta";
import { SiteHeaderMenuInfo } from "../../molecules/site-header-menu-info";
import { SiteHeaderTextSubmenu } from "../../molecules/site-header-text-submenu";
import { SiteHeaderMenu } from "./SiteHeaderMenu";
import type { SiteHeaderMenuProps } from "./types";

function textBlock(title: string, href: string) {
  return (
    <SiteHeaderTextSubmenu
      title={title}
      links={[{ label: `${title} overview`, href }]}
    />
  );
}

const threeBlocks = (
  <>
    <SiteHeaderMenuInfo
      title="Explore ISC2"
      description="Find the path that fits your career."
    />
    {textBlock("Certifications", "/certifications")}
    <SiteHeaderImageCta
      href="/ai-security"
      title="AI Security Academy"
      linkText="Explore Flexible Learning"
      image={{ src: "https://placehold.org/640x640", alt: "" }}
    />
  </>
);

const sixBlocks = (
  <>
    <SiteHeaderMenuInfo
      title="Explore ISC2"
      description="Find the path that fits your career."
    />
    {textBlock("Certifications", "/certifications")}
    {textBlock("Training", "/training")}
    <SiteHeaderIconSubmenu
      title="Courses"
      items={[
        {
          icon: (
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <circle
                cx="12"
                cy="12"
                r="10"
                fill="none"
                stroke="currentColor"
              />
            </svg>
          ),
          title: "CC",
          description: "Cybersecurity Foundations",
          href: "/courses/cc",
        },
      ]}
    />
    {textBlock("Community", "/community")}
    <SiteHeaderImageCta
      href="/ai-security"
      title="AI Security Academy"
      linkText="Explore Flexible Learning"
      image={{ src: "https://placehold.org/640x640", alt: "" }}
    />
  </>
);

/**
 * SiteHeaderMenu is the header menu panel: a grid of the passed menu blocks
 * that overlays the page below the header and closes on an outside press,
 * Escape, or a route change. It renders no trigger and no close button.
 */
const meta = {
  title: "organisms/SiteHeaderMenu",
  component: SiteHeaderMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    label: "Main menu",
  },
  argTypes: {
    columns: { control: "number" },
    label: { control: "text" },
  },
} satisfies Meta<typeof SiteHeaderMenu>;

export default meta;

type Story = StoryObj<typeof SiteHeaderMenu>;

function HeaderMenuDemo({ children, ...props }: SiteHeaderMenuProps) {
  const [open, setOpen] = useState(props.open ?? false);
  return (
    <div className="min-h-96 bg-background text-foreground">
      <header className="relative border-b border-border">
        <div className="flex h-20 items-center justify-between px-6">
          <span className="text-sm font-medium">ISC2 Chapter Spain</span>
          <button
            type="button"
            data-slot="site-header-menu-demo-trigger"
            aria-expanded={open}
            className="rounded-md px-3 py-2 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            onClick={() => {
              setOpen((value) => !value);
            }}
          >
            Menu
          </button>
        </div>
        <SiteHeaderMenu {...props} open={open} onOpenChange={setOpen}>
          {children}
        </SiteHeaderMenu>
      </header>
      <main>
        <p className="px-6 py-10 text-sm">
          Page content stays below the header and under the open menu.
        </p>
      </main>
    </div>
  );
}

/** The closed panel: hidden with display none. */
export const Closed: Story = {
  render: (args) => <HeaderMenuDemo {...args}>{threeBlocks}</HeaderMenuDemo>,
};

/** The open three-block menu: info, one text submenu, and the image CTA. */
export const Open: Story = {
  args: {
    open: true,
    columns: 3,
  },
  render: (args) => <HeaderMenuDemo {...args}>{threeBlocks}</HeaderMenuDemo>,
};

/** The open six-column menu with every block type and the CTA in the last column. */
export const SixColumns: Story = {
  args: {
    open: true,
    columns: 6,
  },
  render: (args) => <HeaderMenuDemo {...args}>{sixBlocks}</HeaderMenuDemo>,
};
