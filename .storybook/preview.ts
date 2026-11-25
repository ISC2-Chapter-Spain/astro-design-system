import type { Preview } from "@storybook/react-vite";
import "../packages/ui/dist/tokens.theme.css";
import "../packages/ui/src/styles/globals.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
  },
};

export default preview;
