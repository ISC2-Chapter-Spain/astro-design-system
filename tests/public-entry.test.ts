import { expect, test } from "vitest";
import * as publicEntry from "../packages/ui/src/index";

test("the public entry ships one rule and no second decorative rule", () => {
  expect(publicEntry).toHaveProperty("Separator");
  expect(publicEntry).not.toHaveProperty("Divider");
});

test("the public entry ships no LinkedIn template once the canvas lives in the organisms", () => {
  expect(publicEntry).not.toHaveProperty("LinkedInPostShell");
  expect(publicEntry).not.toHaveProperty("linkedInPostShellVariants");
});
