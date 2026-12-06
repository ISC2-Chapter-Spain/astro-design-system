import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./DropdownMenu";

/** Playground knobs map to fixture trigger/items as simple strings. */
type DropdownMenuPlaygroundArgs = {
  triggerLabel: string;
  firstItemLabel: string;
  secondItemLabel: string;
  thirdItemLabel: string;
  disableSecondItem: boolean;
};

/**
 * DropdownMenu opens a list of actions.
 * The trigger is a button with a decorative caret, so it does not read as a plain button.
 * The panel uses the popover token. Items use the accent token when focused.
 */
const meta = {
  title: "atoms/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
  args: {
    triggerLabel: "Account",
    firstItemLabel: "Profile",
    secondItemLabel: "Settings",
    thirdItemLabel: "Log out",
    disableSecondItem: false,
  },
  argTypes: {
    triggerLabel: {
      control: "text",
      description: "Trigger button label",
    },
    firstItemLabel: {
      control: "text",
      description: "First menu item label",
    },
    secondItemLabel: {
      control: "text",
      description: "Second menu item label",
    },
    thirdItemLabel: {
      control: "text",
      description: "Third menu item label (after separator)",
    },
    disableSecondItem: {
      control: "boolean",
      description: "Disable the second menu item",
    },
  },
  parameters: {
    controls: {
      include: [
        "triggerLabel",
        "firstItemLabel",
        "secondItemLabel",
        "thirdItemLabel",
        "disableSecondItem",
      ],
    },
  },
} satisfies Meta<DropdownMenuPlaygroundArgs>;

export default meta;

type Story = StoryObj<DropdownMenuPlaygroundArgs>;

/** Args-driven playground for Controls. Gallery stories below stay render-only. */
export const Playground: Story = {
  render: ({
    triggerLabel,
    firstItemLabel,
    secondItemLabel,
    thirdItemLabel,
    disableSecondItem,
  }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button">{triggerLabel}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>{firstItemLabel}</DropdownMenuItem>
        <DropdownMenuItem disabled={disableSecondItem}>
          {secondItemLabel}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>{thirdItemLabel}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/** Account actions. The trigger keeps the button role and shows the menu caret. */
export const Default: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button">Account</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

/** A disabled item stays in the menu and does not take focus. */
export const DisabledItem: Story = {
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button">Account</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem disabled>Billing</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};
