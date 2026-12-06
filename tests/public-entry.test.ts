import { expect, test } from "vitest";
import * as publicEntry from "../packages/ui/src/index";

test("the public entry ships one rule and no second decorative rule", () => {
  expect(publicEntry).toHaveProperty("Separator");
  expect(publicEntry).not.toHaveProperty("Divider");
});
