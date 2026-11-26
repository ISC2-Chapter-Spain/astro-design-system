import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["tests/a11y/**/*.test.tsx", "packages/ui/src/**/*.a11y.test.tsx"],
  },
});
