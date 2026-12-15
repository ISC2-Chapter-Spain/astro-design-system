import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavDropdown } from "./NavDropdown";
import type { NavDropdownItem } from "./types";

/** Playground knobs; menu destinations stay a fixed fixture. */
type NavDropdownPlaygroundArgs = {
  label: string;
};

const eventFixtureItems: readonly NavDropdownItem[] = [
  { label: "Próximos", href: "#proximos" },
  { label: "Archivo", href: "#archivo" },
];

/**
 * NavDropdown is a chapter navigation item that opens a menu of links.
 * The trigger and each link come from the caller.
 */
const meta = {
  title: "molecules/NavDropdown",
  component: NavDropdown,
  tags: ["autodocs"],
  args: {
    label: "Eventos",
  },
  argTypes: {
    label: {
      control: "text",
      description: "Trigger and navigation name",
    },
  },
  parameters: {
    controls: {
      include: ["label"],
    },
  },
} satisfies Meta<NavDropdownPlaygroundArgs>;

export default meta;

type Story = StoryObj<NavDropdownPlaygroundArgs>;

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {
  render: ({ label }) => (
    <NavDropdown label={label} items={eventFixtureItems} />
  ),
};

/** Open panel, mirroring the reference open menu; no item holds focus on open. */
export const OpenPanel: Story = {
  render: () => (
    <NavDropdown label="Eventos" items={eventFixtureItems} defaultOpen />
  ),
};

/** Spanish destinations for events. */
export const Default: Story = {
  render: () => <NavDropdown label="Eventos" items={eventFixtureItems} />,
};

/** English destinations for the same menu. */
export const English: Story = {
  render: () => (
    <NavDropdown
      label="Events"
      items={[
        { label: "Upcoming", href: "#upcoming" },
        { label: "Archive", href: "#archive" },
      ]}
    />
  ),
};
