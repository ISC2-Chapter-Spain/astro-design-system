import type { CartIconProps } from "./types";
import { cartIconClass } from "./types";

/**
 * CartIcon draws the confirmed cart (basket) glyph as inline SVG: the basket
 * body and its handle, both painting with the inherited text color.
 * It is decorative: the control that renders it owns the accessible name.
 */
export function CartIcon({ className }: CartIconProps) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className ?? cartIconClass}
    >
      <path
        className="fill-current"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M70.125 70.2306L78.736 36.7694H18.2634L26.8713 70.2306H70.125ZM23.0618 75H73.9341L85 32H12L23.0618 75Z"
      />
      <path
        className="fill-current"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M37.8792 14H59.1208L65 16.8343V28H60.1555V19.7754L57.9903 18.7316H39.0097L36.8445 19.7754V28H32V16.8343L37.8792 14Z"
      />
    </svg>
  );
}
