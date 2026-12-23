import {
  type CertificationIconProps,
  certificationIconClass,
  certificationIconDefaultSlot,
  certificationIconFragmentFill,
  certificationIconFragmentPath,
  certificationIconFrameFill,
  certificationIconFramePath,
  certificationIconRimClass,
  certificationIconRimPath,
  certificationIconRimWidth,
  certificationIconShadowLayers,
} from "./types";

/**
 * Paints the generic certification frame with one colored bottom-right
 * fragment per certification. The frame paints white and keeps its shaded
 * inner rim and under-edge shadow, so the mark reads on white, dark and
 * colored surfaces; the fragment reads `--certification-<id>`. The mark is
 * decorative: the certification name belongs in text next to it.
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
      {certificationIconShadowLayers.map((layer) => (
        <ellipse
          key={layer.className}
          cx={layer.cx}
          cy={layer.cy}
          rx={layer.rx}
          ry={layer.ry}
          className={layer.className}
        />
      ))}
      <path
        className={certificationIconFrameFill}
        d={certificationIconFramePath}
      />
      <path fill={fragmentFill} d={certificationIconFragmentPath} />
      <path
        className={certificationIconRimClass}
        strokeWidth={certificationIconRimWidth}
        d={certificationIconRimPath}
      />
    </svg>
  );
}
