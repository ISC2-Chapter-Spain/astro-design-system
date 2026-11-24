import { expect, test } from "vitest";
import { packageName } from "@isc2-chapter-spain/ui";

test("workspace package name resolves", () => {
  expect(packageName).toBe("@isc2-chapter-spain/ui");
});
