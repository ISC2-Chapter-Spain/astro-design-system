import { addons } from "storybook/manager-api";
import { managerTheme } from "./theme";

/**
 * Brands the manager chrome (sidebar, toolbar, panels) with the same values the
 * preview tokens expose. See `./theme.ts` for the mapping and its limits.
 */
addons.setConfig({ theme: managerTheme });
