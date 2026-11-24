import { packageName } from "@isc2-chapter-spain/ui";
import { expect, test } from "vitest";

test("workspace package name resolves", () => {
  expect(packageName).toBe("@isc2-chapter-spain/ui");
});
