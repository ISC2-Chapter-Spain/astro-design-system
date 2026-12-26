import { useId } from "react";
import {
  type CertificationIconGradientStop,
  type CertificationIconProps,
  certificationIconClass,
  certificationIconDefaultSlot,
  certificationIconEdgeGradientStops,
  certificationIconFaceShadowClass,
  certificationIconFaceShadowPaths,
  certificationIconFragmentFill,
  certificationIconFragmentPath,
  certificationIconFrameGradientStops,
  certificationIconFramePath,
  certificationIconShadowLayers,
  certificationIconStrokeWidth,
} from "./types";

function GradientStops({ stops }: { stops: CertificationIconGradientStop[] }) {
  return (
    <>
      {stops.map((stop) => (
        <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
      ))}
    </>
  );
}

/**
 * Paints the generic certification frame from the base asset geometry with one
 * colored bottom-right fragment per certification. The frame fills with the
 * asset's top-to-bottom gradient and every edge of the silhouette strokes with
 * its diagonal edge gradient at the asset's width, plus an inner-face shadow
 * and a base shadow as plain shapes with no filter, clip path or mask. The
 * fragment reads `--certification-<id>`, so the mark reads on white, dark and
 * colored surfaces. The two gradient ids are unique per rendered instance. The
 * icon is decorative: the certification name belongs in text next to it.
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
  const instanceId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const frameGradientId = `certification-icon-frame-${instanceId}`;
  const edgeGradientId = `certification-icon-edge-${instanceId}`;
  return (
    <svg
      viewBox="0 0 225 225"
      aria-hidden="true"
      focusable="false"
      data-slot={rest["data-slot"] ?? certificationIconDefaultSlot}
      className={className ?? certificationIconClass}
    >
      <defs>
        <linearGradient id={frameGradientId} x1="0" y1="0" x2="0" y2="1">
          <GradientStops stops={certificationIconFrameGradientStops} />
        </linearGradient>
        <linearGradient id={edgeGradientId} x1="0" y1="0" x2="1" y2="1">
          <GradientStops stops={certificationIconEdgeGradientStops} />
        </linearGradient>
      </defs>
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
        fill={`url(#${frameGradientId})`}
        stroke={`url(#${edgeGradientId})`}
        strokeWidth={certificationIconStrokeWidth}
        d={certificationIconFramePath}
      />
      <path
        fill={fragmentFill}
        stroke={`url(#${edgeGradientId})`}
        strokeWidth={certificationIconStrokeWidth}
        d={certificationIconFragmentPath}
      />
      {certificationIconFaceShadowPaths.map((d) => (
        <path key={d} className={certificationIconFaceShadowClass} d={d} />
      ))}
    </svg>
  );
}
