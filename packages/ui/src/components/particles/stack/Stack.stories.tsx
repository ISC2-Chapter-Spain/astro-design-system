import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { Stack } from "./Stack";

const marker: CSSProperties = {
  background: "var(--muted)",
  color: "var(--foreground)",
  padding: "var(--spacing)",
};

/**
 * Stack lays direct children out in a column or a row.
 * Gap is a spacing-scale step (`gap-1` through `gap-24`). Nested stacks keep their own gap.
 */
const meta = {
  title: "particles/Stack",
  component: Stack,
  tags: ["autodocs"],
} satisfies Meta<typeof Stack>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A column with the default gap of 4. */
export const Column: Story = {
  render: () => (
    <Stack>
      <div style={marker}>One</div>
      <div style={marker}>Two</div>
      <div style={marker}>Three</div>
    </Stack>
  ),
};

/** A row uses the same gap scale on the horizontal axis. */
export const Row: Story = {
  render: () => (
    <Stack direction="row">
      <div style={marker}>One</div>
      <div style={marker}>Two</div>
      <div style={marker}>Three</div>
    </Stack>
  ),
};

/** Wider and tighter steps from the spacing scale. */
export const Gaps: Story = {
  render: () => (
    <Stack gap={6}>
      <Stack direction="row" gap={2}>
        <div style={marker}>gap 2</div>
        <div style={marker}>gap 2</div>
      </Stack>
      <Stack direction="row" gap={8}>
        <div style={marker}>gap 8</div>
        <div style={marker}>gap 8</div>
      </Stack>
    </Stack>
  ),
};

/** The inner stack keeps gap 2. The outer gap does not collapse into it. */
export const Nested: Story = {
  render: () => (
    <Stack gap={8}>
      <div style={marker}>Outer</div>
      <Stack direction="row" gap={2}>
        <div style={marker}>Inner</div>
        <div style={marker}>Inner</div>
      </Stack>
    </Stack>
  ),
};
