import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    include: [
      "tests/integration/**/*.test.tsx",
      "apps/docs/src/**/*.integration.test.tsx",
      "packages/ui/src/**/*.integration.test.tsx",
    ],
  },
});
