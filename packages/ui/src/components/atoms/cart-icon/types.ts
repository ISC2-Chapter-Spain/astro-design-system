/**
 * Default utilities for the cart glyph: the 20 by 20 box the confirmed
 * markup declares, kept from shrinking inside a flex button.
 */
export const cartIconClass = "size-5 shrink-0";

export type CartIconProps = {
  /** Replaces the default `size-5 shrink-0` utility pair. */
  className?: string;
};
