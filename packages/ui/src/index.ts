/**
 * Public entry. Particles are the only components exported.
 * Token values stay in the generated theme, not in this module.
 */
export const packageName = "@isc2-chapter-spain/ui" as const;

export type {
  SpacerAxis,
  SpacerProps,
  SpacerSize,
} from "./components/particles/spacer";
export { Spacer } from "./components/particles/spacer";
export type {
  StackDirection,
  StackGap,
  StackProps,
} from "./components/particles/stack";
export { Stack } from "./components/particles/stack";
