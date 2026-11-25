import { expect, test } from "vitest";

test("intentional failure proves the unit job", () => {
  expect(true).toBe(false);
});
