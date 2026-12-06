import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./NavigationMenu";
import {
  navigationMenuItemLinkStyle,
  navigationMenuTriggerStyle,
} from "./types";

/** Playground knobs map to fixture trigger/links as simple strings. */
type NavigationMenuPlaygroundArgs = {
  triggerLabel: string;
  firstLinkLabel: string;
  firstLinkHref: string;
  secondLinkLabel: string;
  secondLinkHref: string;
  rowLinkLabel: string;
  rowLinkHref: string;
};

/**
 * NavigationMenu is a row of links.
 * A trigger opens a panel on the popover token. A direct link stays in the row.
 */
const meta = {
  title: "atoms/NavigationMenu",
  component: NavigationMenu,
  tags: ["autodocs"],
  args: {
    triggerLabel: "Chapter",
    firstLinkLabel: "Events",
    firstLinkHref: "/events",
    secondLinkLabel: "About",
    secondLinkHref: "/about",
    rowLinkLabel: "Catalog",
    rowLinkHref: "/catalog",
  },
  argTypes: {
    triggerLabel: {
      control: "text",
      description: "Panel trigger label",
    },
    firstLinkLabel: {
      control: "text",
      description: "First panel link label",
    },
    firstLinkHref: {
      control: "text",
      description: "First panel link href",
    },
    secondLinkLabel: {
      control: "text",
      description: "Second panel link label",
    },
    secondLinkHref: {
      control: "text",
      description: "Second panel link href",
    },
    rowLinkLabel: {
      control: "text",
      description: "Direct row link label",
    },
    rowLinkHref: {
      control: "text",
      description: "Direct row link href",
    },
  },
  parameters: {
    controls: {
      include: [
        "triggerLabel",
        "firstLinkLabel",
        "firstLinkHref",
        "secondLinkLabel",
        "secondLinkHref",
        "rowLinkLabel",
        "rowLinkHref",
      ],
    },
  },
} satisfies Meta<NavigationMenuPlaygroundArgs>;

export default meta;

type Story = StoryObj<NavigationMenuPlaygroundArgs>;

/** Args-driven playground for Controls. Gallery story below stays render-only. */
export const Playground: Story = {
  render: ({
    triggerLabel,
    firstLinkLabel,
    firstLinkHref,
    secondLinkLabel,
    secondLinkHref,
    rowLinkLabel,
    rowLinkHref,
  }) => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{triggerLabel}</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink
              className={navigationMenuItemLinkStyle()}
              href={firstLinkHref}
            >
              {firstLinkLabel}
            </NavigationMenuLink>
            <NavigationMenuLink
              className={navigationMenuItemLinkStyle()}
              href={secondLinkHref}
            >
              {secondLinkLabel}
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            href={rowLinkHref}
          >
            {rowLinkLabel}
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};

/** Chapter opens Events and About. Catalog is a link in the row. */
export const Default: Story = {
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Chapter</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink
              className={navigationMenuItemLinkStyle()}
              href="/events"
            >
              Events
            </NavigationMenuLink>
            <NavigationMenuLink
              className={navigationMenuItemLinkStyle()}
              href="/about"
            >
              About
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            className={navigationMenuTriggerStyle()}
            href="/catalog"
          >
            Catalog
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};
