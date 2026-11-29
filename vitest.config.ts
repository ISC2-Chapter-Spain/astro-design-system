import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts", "packages/ui/src/**/*.test.tsx"],
    exclude: [
      "tests/a11y/**",
      "tests/integration/**",
      "packages/ui/src/**/*.a11y.test.tsx",
      "packages/ui/src/**/*.integration.test.tsx",
    ],
  },
});
