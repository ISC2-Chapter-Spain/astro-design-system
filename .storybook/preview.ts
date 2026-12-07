import { withThemeByClassName } from "@storybook/addon-themes";
import type { Preview, ReactRenderer } from "@storybook/react-vite";
import "./preview.css";
import { managerTheme } from "./theme";

/**
 * The theme toolbar toggles the `.dark` class the generated theme already emits.
 * The class is empty until #95 ships dark aliases, so selecting dark is
 * scaffolding: it proves the toggle, not a palette.
 */
const themeDecorator = withThemeByClassName<ReactRenderer>({
  themes: { light: "", dark: "dark" },
  defaultTheme: "light",
  parentSelector: "html",
});

/**
 * Global Controls defaults for non-technical play.
 * Per-component argTypes and Playground stories land in follow-up issues (#182–#241).
 * Policy: README Storybook → Controls.
 */
const preview: Preview = {
  decorators: [themeDecorator],
  parameters: {
    layout: "centered",
    // Docs chrome uses the manager theme so the documentation pages do not
    // fall back to the stock Storybook light skin. See `./theme.ts`.
    docs: { theme: managerTheme },
    options: {
      // Getting started leads the Documentation group; the pages after it keep a
      // deliberate reading order instead of falling back to alphabetical.
      // Unlisted groups (particles, atoms, molecules, …) stay alphabetical.
      storySort: {
        order: [
          "Documentation",
          ["Introduction", "Consumer guide", "Brand audit", "Storybook pages"],
        ],
      },
    },
    controls: {
      // Hide props that invite invalid or unsafe play. Stories may re-enable
      // a simple string `children` / label via local argTypes when useful.
      exclude:
        /^(className|asChild|ref|children|dangerouslySetInnerHTML|on[A-Z].*)$/,
    },
  },
};

export default preview;
