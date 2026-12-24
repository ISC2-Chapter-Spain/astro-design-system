import {
  type CertificationIconProps,
  certificationIconBorderClass,
  certificationIconBorderWidth,
  certificationIconClass,
  certificationIconDefaultSlot,
  certificationIconFaceShadowClass,
  certificationIconFaceShadowPaths,
  certificationIconFragmentFill,
  certificationIconFragmentPath,
  certificationIconFrameFill,
  certificationIconFramePath,
  certificationIconShadowLayers,
} from "./types";

/**
 * Paints the generic certification frame with one colored bottom-right
 * fragment per certification. Every edge of the silhouette carries a black
 * rule that stays one CSS pixel at any icon size, the frame paints white with
 * an inner-face shadow and a base shadow, and the fragment reads
 * `--certification-<id>`, so the mark reads on white, dark and colored
 * surfaces. The icon is decorative: the certification name belongs in text
 * next to it.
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
        className={`${certificationIconFrameFill} ${certificationIconBorderClass}`}
        strokeWidth={certificationIconBorderWidth}
        vectorEffect="non-scaling-stroke"
        d={certificationIconFramePath}
      />
      <path
        fill={fragmentFill}
        className={certificationIconBorderClass}
        strokeWidth={certificationIconBorderWidth}
        vectorEffect="non-scaling-stroke"
        d={certificationIconFragmentPath}
      />
      {certificationIconFaceShadowPaths.map((d) => (
        <path key={d} className={certificationIconFaceShadowClass} d={d} />
      ))}
    </svg>
  );
}
