import type { Meta, StoryObj } from "@storybook/react-vite";

const pairs = [
  ["Success", "var(--success)", "var(--success-foreground)"],
  ["Warning", "var(--warning)", "var(--warning-foreground)"],
  ["Info", "var(--info)", "var(--info-foreground)"],
] as const;

function ExtensionSwatches() {
  return (
    <div style={{ display: "grid", gap: "0.75rem", width: "16rem" }}>
      {pairs.map(([label, background, color]) => (
        <div key={label} style={{ background, color, padding: "0.75rem 1rem" }}>
          {label}
        </div>
      ))}
    </div>
  );
}

const meta = {
  title: "Tokens/Extension",
  component: ExtensionSwatches,
} satisfies Meta<typeof ExtensionSwatches>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Pairs: Story = {};
