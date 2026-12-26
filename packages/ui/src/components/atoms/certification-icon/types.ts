/**
 * The nine certifications the atom paints, keyed as the token group names them.
 * The atom owns the union so it stays inside the atoms tier; the test asserts
 * this list equals `certificationIds` from the certification header module.
 */
export const certificationIconIds = [
  "cc",
  "sscp",
  "cissp",
  "ccsp",
  "cgrc",
  "csslp",
  "issap",
  "issep",
  "issmp",
] as const;

export type CertificationIconId = (typeof certificationIconIds)[number];

/**
 * Fill of the bottom-right fragment. Each value reads the custom property the
 * token build emits for that certification, so no new token value is added and
 * nothing is aliased into `semantic.*` or `extension.*`.
 */
export const certificationIconFragmentFill: Record<
  CertificationIconId,
  string
> = {
  cc: "var(--certification-cc)",
  sscp: "var(--certification-sscp)",
  cissp: "var(--certification-cissp)",
  ccsp: "var(--certification-ccsp)",
  cgrc: "var(--certification-cgrc)",
  csslp: "var(--certification-csslp)",
  issap: "var(--certification-issap)",
  issep: "var(--certification-issep)",
  issmp: "var(--certification-issmp)",
};

/** One stop of a gradient: a token read and its fractional offset. */
export type CertificationIconGradientStop = {
  offset: number;
  color: string;
};

/**
 * Face paint of the base asset: a top-to-bottom gradient that starts and ends
 * white and cools to the muted neutral in the middle. The stops read the
 * custom properties the token build emits instead of carrying raw values, and
 * they stay token reads so a caller-supplied `className` cannot change the
 * face color; it only sets size or layout.
 */
export const certificationIconFrameGradientStops: CertificationIconGradientStop[] =
  [
    { offset: 0, color: "var(--white-00)" },
    { offset: 0.48, color: "var(--muted)" },
    { offset: 1, color: "var(--white-00)" },
  ];

/**
 * Edge paint of the base asset: a diagonal gradient from the light border
 * neutral over white in the middle to the darker ring neutral. Every edge of
 * the silhouette, the outer contour, the inner window and both sides of each
 * gap, strokes with this gradient at `certificationIconStrokeWidth`; the stroke
 * is not `non-scaling`, so it scales with the 225 grid.
 */
export const certificationIconEdgeGradientStops: CertificationIconGradientStop[] =
  [
    { offset: 0, color: "var(--border)" },
    { offset: 0.42, color: "var(--white-00)" },
    { offset: 1, color: "var(--ring)" },
  ];

/**
 * Stroke width in the 225 grid units of the base asset. It scales with the
 * grid, so at the default `size-6` pair the rule draws a sub-pixel hairline and
 * only reaches its full weight on a large render.
 */
export const certificationIconStrokeWidth = 1.2;

/** Default utility pair. A caller-supplied `className` replaces it. */
export const certificationIconClass = "size-6 shrink-0";

export const certificationIconDefaultSlot = "certification-icon";

/**
 * Geometry copied verbatim from the base asset `base-cert.svg` (225 x 225):
 * outer box x 43.5..181.5, y 42.5..176 with corner radius 24.5; band about
 * 12.5 units on the left, 13.5 on the top and 12.5 on the right; inner window
 * x 56..169, y 56.5..164 with corner radius 13. The ring breaks twice: the
 * right edge at y 112.5..122 and the bottom edge at x 112.5..122. The corner
 * piece between both gaps, marked `lower-right-quarter` in the asset, is the
 * fragment the variants paint.
 */
export const certificationIconFramePath =
  "M68 42.5 H157 C171.6 42.5 181.5 52.6 181.5 67 V112.5 H169 V69.5 C169 61.4 164.5 56.5 156 56.5 H69 C60.6 56.5 56 61.5 56 69.5 V151.5 C56 159.2 60.8 164 69 164 H112.5 V176 H68 C53.5 176 43.5 166.2 43.5 151.5 V67 C43.5 52.3 53.5 42.5 68 42.5Z";

export const certificationIconFragmentPath =
  "M122 164 H156 C164.2 164 169 159.2 169 151.5 V122 H181.5 V153 C181.5 167.5 171.4 176 157 176 H122 Z";

/** One step of the inner-face shadow: the band reaching `grow` units out. */
function certificationIconFaceShadowPath(grow: number): string {
  const radius = 13 + grow;
  const top = 56.5 - grow;
  const left = 56 - grow;
  const right = 169 + grow;
  return [
    // Frame: from the right gap, over the top, to the end of the left edge.
    `M${right} 112.5`,
    "V69.5",
    `A${radius} ${radius} 0 0 0 156 ${top}`,
    "H69",
    `A${radius} ${radius} 0 0 0 ${left} 69.5`,
    "V151",
    "H56",
    "V69.5",
    "A13 13 0 0 1 69 56.5",
    "H156",
    "A13 13 0 0 1 169 69.5",
    "V112.5",
    "Z",
    // Fragment: the inner edge of its vertical leg, between the two gaps.
    `M${right} 122`,
    "V151",
    "H169",
    "V122",
    "Z",
  ].join(" ");
}

/**
 * Inner-face shadow traced from the asset: the frame darkens next to its inner
 * contour, strongest at the contour and decaying within about three units, on
 * the top band, both side bands and the inner edge of the fragment's vertical
 * leg, and not on the bottom band under the window. Three stacked bands, each
 * one unit further from the contour than the last, build that decay with a
 * single token fill instead of a filter.
 */
export const certificationIconFaceShadowClass = "fill-foreground/5";

export const certificationIconFaceShadowPaths = [1, 2, 3].map(
  certificationIconFaceShadowPath,
);

export type CertificationIconShadowLayer = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  className: string;
};

/**
 * Base shadow traced from the asset: it reaches about x 12.5..212.5 at its
 * widest, sits only below the bottom stroke at y 176, is strongest in the
 * first row under the silhouette and fades within about five rows. The top edge
 * and the vertical edges carry no shadow, and the asset's blurred ground
 * ellipse is not reproduced as a filter: these two flat ellipses stand in for
 * it.
 */
export const certificationIconShadowLayers: CertificationIconShadowLayer[] = [
  { cx: 112.5, cy: 176.5, rx: 100, ry: 0.5, className: "fill-foreground/40" },
  { cx: 112.5, cy: 178.2, rx: 92, ry: 1.6, className: "fill-foreground/8" },
];

export type CertificationIconProps = {
  /** Which certification the fragment paints. Required; there is no default. */
  certification: CertificationIconId;
  /** Replaces the default size utility pair. */
  className?: string;
  /** Replaces the default `certification-icon` data slot. */
  "data-slot"?: string;
};
