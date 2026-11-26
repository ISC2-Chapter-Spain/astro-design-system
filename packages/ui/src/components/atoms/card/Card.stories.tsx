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

/**
 * Card groups a title, a description, body text, and actions.
 * Every part is a div. The surface uses the card token and the border token.
 */
const meta = {
  title: "atoms/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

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
