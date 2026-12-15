import type { Meta, StoryObj } from "@storybook/react-vite";
import { EventCategoryTabs } from "./EventCategoryTabs";
import type {
  EventCategoryTabsCategory,
  EventCategoryTabsProps,
} from "./types";

/**
 * EventCategoryTabs shows one scrollable category bar over its panels.
 * The labels, items, and panel content come from the caller.
 */
const meta = {
  title: "molecules/EventCategoryTabs",
  component: EventCategoryTabs,
  tags: ["autodocs"],
  args: {
    categories: [
      {
        id: "in-person",
        label: "In-Person Events",
        items: ["Madrid", "Barcelona"],
      },
      {
        id: "virtual",
        label: "Virtual Events",
        items: ["Online"],
      },
      {
        id: "partner",
        label: "Partner Events",
        items: ["Valencia"],
      },
      {
        id: "webinars",
        label: "Webinars",
        items: ["Security"],
      },
      {
        id: "all",
        label: "Explore All",
        items: ["Madrid", "Online"],
      },
    ],
    defaultCategory: "in-person",
    renderPanel: (category) => <Panel category={category} />,
  },
  argTypes: {
    categories: {
      control: "object",
      description: "Categories shown in order, each with id, label, and items",
    },
    defaultCategory: {
      control: "text",
      description: "Category id selected on first render",
    },
    renderPanel: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: ["categories", "defaultCategory"],
    },
  },
} satisfies Meta<EventCategoryTabsProps<string>>;

export default meta;

type Story = StoryObj<typeof meta>;

function Panel({ category }: { category: EventCategoryTabsCategory<string> }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {category.items.map((item) => (
        <li
          key={item}
          className="rounded-lg border border-border bg-card p-4 text-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Args-driven playground for Controls. Galleries below keep their own fixtures. */
export const Playground: Story = {};

const fiveCategories = [
  {
    id: "in-person",
    label: "In-Person Events",
    items: ["Madrid", "Barcelona"],
  },
  { id: "virtual", label: "Virtual Events", items: ["Online"] },
  { id: "partner", label: "Partner Events", items: ["Valencia"] },
  { id: "webinars", label: "Webinars", items: ["Security"] },
  { id: "all", label: "Explore All", items: ["Madrid", "Online"] },
];

const threeCategories = fiveCategories.slice(0, 3);

/** Five categories matching the reference bar. */
export const FiveCategories: Story = {
  args: { categories: fiveCategories },
};

/** Three categories leave free space after the last trigger. */
export const ThreeCategories: Story = {
  args: { categories: threeCategories },
};

/** Narrow viewport gallery: the row scrolls instead of wrapping or clipping. */
export const NarrowViewport: Story = {
  args: { categories: fiveCategories },
  globals: { viewport: { value: "mobile1" } },
};
