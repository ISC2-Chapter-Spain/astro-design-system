import {
  type CertificationIconProps,
  certificationIconClass,
  certificationIconDefaultSlot,
  certificationIconFragmentFill,
  certificationIconFragmentPath,
  certificationIconFramePath,
} from "./types";

/**
 * Paints the generic certification frame with one colored bottom-right
 * fragment per certification. The frame follows `currentColor`; the fragment
 * reads `--certification-<id>`. The mark is decorative: the certification name
 * belongs in text next to it.
 */
export function CertificationIcon({
  certification,
  className,
  ...rest
}: CertificationIconProps) {
  const fragmentFill = certificationIconFragmentFill[certification];
  if (!fragmentFill) {
    throw new Error(`Certification icon ${certification} is not supported.`);
  }
  return (
    <svg
      viewBox="0 0 225 225"
      aria-hidden="true"
      focusable="false"
      data-slot={rest["data-slot"] ?? certificationIconDefaultSlot}
      className={className ?? certificationIconClass}
    >
      <path className="fill-current" d={certificationIconFramePath} />
      <path fill={fragmentFill} d={certificationIconFragmentPath} />
    </svg>
  );
}
