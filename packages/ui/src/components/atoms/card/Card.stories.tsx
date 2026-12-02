import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./Card";

/** Playground knobs map to compound Card slots as simple strings. */
type CardPlaygroundArgs = {
  title: string;
  description: string;
  body: string;
  footer: string;
};

/**
 * Card groups a title, a description, body text, and actions.
 * Every part is a div. The surface uses the card token and the border token.
 */
const meta = {
  title: "atoms/Card",
  component: Card,
  tags: ["autodocs"],
  args: {
    title: "Chapter meeting",
    description: "Madrid",
    body: "Next session is open to members.",
    footer: "Details",
  },
  argTypes: {
    title: {
      control: "text",
      description: "Card title",
    },
    description: {
      control: "text",
      description: "Card description (empty hides it)",
    },
    body: {
      control: "text",
      description: "Body copy",
    },
    footer: {
      control: "text",
      description: "Footer button label (empty hides the footer)",
    },
  },
  parameters: {
    controls: {
      include: ["title", "description", "body", "footer"],
    },
  },
} satisfies Meta<CardPlaygroundArgs>;

export default meta;

type Story = StoryObj<CardPlaygroundArgs>;

/** Args-driven playground for Controls. Gallery stories below stay render-only. */
export const Playground: Story = {
  render: ({ title, description, body, footer }) => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>{body}</CardContent>
      {footer ? (
        <CardFooter>
          <Button type="button">{footer}</Button>
        </CardFooter>
      ) : null}
    </Card>
  ),
};

/** A meeting card. The footer button is the only control. */
export const Default: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Chapter meeting</CardTitle>
        <CardDescription>Madrid</CardDescription>
      </CardHeader>
      <CardContent>Next session is open to members.</CardContent>
      <CardFooter>
        <Button type="button">Details</Button>
      </CardFooter>
    </Card>
  ),
};

/** A surface with a title and body, and no action. */
export const Quiet: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Notes</CardTitle>
      </CardHeader>
      <CardContent>Bring a photo id.</CardContent>
    </Card>
  ),
};
