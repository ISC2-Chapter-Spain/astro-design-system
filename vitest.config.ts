import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts", "packages/ui/src/**/*.test.tsx"],
    exclude: ["tests/a11y/**", "packages/ui/src/**/*.a11y.test.tsx"],
  },
});
