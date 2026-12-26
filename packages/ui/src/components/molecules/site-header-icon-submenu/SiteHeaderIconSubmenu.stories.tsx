import type { Meta, StoryObj } from "@storybook/react-vite";
import { CertificationIcon } from "../../atoms/certification-icon";
import { SiteHeaderIconSubmenu } from "./SiteHeaderIconSubmenu";
import type { SiteHeaderIconSubmenuProps } from "./types";

const imageIcon = (name: string) => ({
  src: `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='68' height='68'%3E%3Crect width='68' height='68' rx='8' fill='%23e5e5e5'/%3E%3Ctext x='34' y='40' text-anchor='middle' font-size='16'%3E${name}%3C/text%3E%3C/svg%3E`,
  alt: "",
});

const certificationIcon = (id: "cc" | "cissp") => (
  <CertificationIcon certification={id} className="size-6 shrink-0" />
);

/**
 * SiteHeaderIconSubmenu is a grid of icon links inside a SiteHeaderMenu: an
 * optional uppercase level-two heading over items that wrap a shipped icon
 * atom or an image icon, a title, and a description. Icon items take the
 * shipped icon atoms (`CertificationIcon`, `CartIcon` or `TrashIcon`); ad-hoc
 * inline SVG placeholders are not the documented usage.
 */
const meta = {
  title: "molecules/SiteHeaderIconSubmenu",
  component: SiteHeaderIconSubmenu,
  tags: ["autodocs"],
  args: {
    title: "Online Self-Paced Courses",
    items: [
      {
        icon: imageIcon("CC"),
        title: "CC",
        description: "Cybersecurity Foundations",
        href: "/training/online-self-paced/cc-online-self-paced",
      },
      {
        icon: imageIcon("CISSP"),
        title: "CISSP",
        description: "Certified Information Systems Security Professional",
        href: "/training/online-self-paced/cissp",
      },
    ],
  },
  argTypes: {
    title: { control: "text", description: "Optional block title" },
    items: { control: "object", description: "Icon links in order" },
  },
} satisfies Meta<typeof SiteHeaderIconSubmenu>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Titled icon grid with image icons. */
export const Default: Story = {};

/** Titled icon grid with shipped certification icon atoms. */
export const CertificationIcons: Story = {
  args: {
    items: [
      {
        icon: certificationIcon("cc"),
        title: "CC",
        description: "Cybersecurity Foundations",
        href: "/training/online-self-paced/cc-online-self-paced",
      },
      {
        icon: certificationIcon("cissp"),
        title: "CISSP",
        description: "Certified Information Systems Security Professional",
        href: "/training/online-self-paced/cissp",
      },
    ],
  },
};

/** Icon grid without the optional heading. */
export const WithoutTitle: Story = {
  render: ({ items }: SiteHeaderIconSubmenuProps) => (
    <div className="max-w-3xl p-8">
      <SiteHeaderIconSubmenu items={items} />
    </div>
  ),
};
