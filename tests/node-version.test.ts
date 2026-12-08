import { expect, test } from "vitest";
import { nodeSupportDecision } from "../scripts/node-version.mjs";

const floor = "22.23.4";
const pin = "24";

test("a Node below the floor exits 1 and names the floor and the pin", () => {
  expect(nodeSupportDecision({ current: "22.23.2", floor, pin })).toEqual({
    exitCode: 1,
    message: [
      "Node v22.23.2 is below the engines.node floor of >=22.23.4.",
      "The .nvmrc pin is 24, which dev and CI run.",
      "Fix: nvm install && nvm use",
    ].join("\n"),
  });
});

test("a Node between the floor and the pin exits 1 and names the pin", () => {
  expect(nodeSupportDecision({ current: "23.11.1", floor, pin })).toEqual({
    exitCode: 1,
    message: [
      "Node v23.11.1 does not match the .nvmrc pin of 24, which dev and CI run.",
      "The engines.node floor is >=22.23.4.",
      "Fix: nvm install && nvm use",
    ].join("\n"),
  });
});

test("the pinned Node exits 0 with no output", () => {
  expect(nodeSupportDecision({ current: "24.9.0", floor, pin })).toEqual({
    exitCode: 0,
    message: "",
  });
});
