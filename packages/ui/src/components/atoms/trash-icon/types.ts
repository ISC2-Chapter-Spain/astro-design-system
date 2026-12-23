/**
 * Default utilities for the trash glyph: the 24 by 24 box the confirmed
 * markup declares, kept from shrinking inside a flex button.
 */
export const trashIconClass = "size-6 shrink-0";

export type TrashIconProps = {
  /** Replaces the default `size-6 shrink-0` utility pair. */
  className?: string;
};
