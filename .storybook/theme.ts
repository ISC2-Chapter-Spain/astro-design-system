import { create } from "storybook/theming";

/**
 * Manager chrome is a mapped approximation of the preview tokens, not the tokens
 * themselves: the manager runs outside the preview iframe, so it cannot read
 * `tokens.theme.css`. Every value below comes from the light set that
 * `pnpm tokens:build` emits into `packages/ui/dist/tokens.theme.css`
 * (`--semantic-color-*`, `--radius`, `--font-sans`), and
 * `tests/storybook-manager-theme.test.ts` fails when they drift apart.
 *
 * `colorPrimary` is `--semantic-color-primary` (`primitive.color.brand.500`,
 * `#3f8e44`) while the brand green conflict in
 * https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94 stays open.
 * If #94 changes the primary, update the token and this file together.
 *
 * Base stays `light` while dark semantic aliases are a stub (#95): the manager
 * has no dark surface values to read yet.
 */
export const managerTheme = create({
  base: "light",
  brandTitle: "ISC2 Chapter Spain design system",
  brandUrl: "./",
  colorPrimary: "#3f8e44",
  colorSecondary: "#737373",
  appBg: "#f5f5f5",
  appContentBg: "#ffffff",
  appHoverBg: "#f5f5f5",
  appPreviewBg: "#ffffff",
  appBorderColor: "#e5e5e5",
  appBorderRadius: 8,
  fontBase: '"Open Sans", Arial, sans-serif',
  fontCode:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  textColor: "#0a0a0a",
  textInverseColor: "#000000",
  textMutedColor: "#737373",
  barBg: "#ffffff",
  barTextColor: "#737373",
  barHoverColor: "#3f8e44",
  barSelectedColor: "#3f8e44",
  inputBg: "#ffffff",
  inputBorder: "#e5e5e5",
  inputTextColor: "#0a0a0a",
  inputBorderRadius: 4,
});
