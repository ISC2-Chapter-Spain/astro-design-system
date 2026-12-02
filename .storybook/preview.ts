import type { Preview } from "@storybook/react-vite";
import "./preview.css";

/**
 * Global Controls defaults for non-technical play.
 * Per-component argTypes and Playground stories land in follow-up issues (#182–#241).
 * Policy: README Storybook → Controls.
 */
const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: {
      // Hide props that invite invalid or unsafe play. Stories may re-enable
      // a simple string `children` / label via local argTypes when useful.
      exclude:
        /^(className|asChild|ref|children|dangerouslySetInnerHTML|on[A-Z].*)$/,
    },
  },
};

export default preview;
