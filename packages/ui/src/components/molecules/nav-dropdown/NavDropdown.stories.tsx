import type { Meta, StoryObj } from "@storybook/react-vite";
import { NavDropdown } from "./NavDropdown";

/**
 * NavDropdown is a chapter navigation item that opens a menu of links.
 * The trigger and each link come from the caller.
 */
const meta = {
  title: "molecules/NavDropdown",
  component: NavDropdown,
  tags: ["autodocs"],
} satisfies Meta<typeof NavDropdown>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Spanish destinations for events. */
export const Default: Story = {
  args: {
    label: "Eventos",
    items: [
      { label: "Próximos", href: "#proximos" },
      { label: "Archivo", href: "#archivo" },
    ],
  },
};

/** English destinations for the same menu. */
export const English: Story = {
  args: {
    label: "Events",
    items: [
      { label: "Upcoming", href: "#upcoming" },
      { label: "Archive", href: "#archive" },
    ],
  },
};
