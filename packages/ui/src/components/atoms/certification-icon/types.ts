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

/**
 * The frame paints white, fixed on the path, so a caller-supplied `className`
 * cannot change its color; it only sets size or layout.
 */
export const certificationIconFrameFill = "fill-white-00";

/**
 * Every edge of the silhouette carries a black rule: the outer contour, the
 * inner window and both sides of each gap. The stroke also sets
 * `vector-effect="non-scaling-stroke"`, so it draws one CSS pixel at any icon
 * size instead of scaling with the 225 grid.
 */
export const certificationIconBorderClass = "stroke-black-100";

export const certificationIconBorderWidth = 1;

/** Default utility pair. A caller-supplied `className` replaces it. */
export const certificationIconClass = "size-6 shrink-0";

export const certificationIconDefaultSlot = "certification-icon";

/**
 * Geometry traced from the shared CDN reference asset (225 x 225) as measured
 * on the 3D export: outer box x 45..178, y 45..175 with corner radius 27; band
 * 13 units on the left and 12 on the top, right and bottom; inner window
 * x 58..166, y 57..163 with corner radius 16. The ring breaks twice: the right
 * edge at y 115..123 and the bottom edge at x 116..125. The corner piece
 * between both gaps is the fragment the variants paint.
 */
export const certificationIconFramePath = [
  "M116 175",
  "H72",
  "A27 27 0 0 1 45 148",
  "V72",
  "A27 27 0 0 1 72 45",
  "H151",
  "A27 27 0 0 1 178 72",
  "V115",
  "H166",
  "V73",
  "A16 16 0 0 0 150 57",
  "H74",
  "A16 16 0 0 0 58 73",
  "V147",
  "A16 16 0 0 0 74 163",
  "H116",
  "Z",
].join(" ");

export const certificationIconFragmentPath = [
  "M178 123",
  "V148",
  "A27 27 0 0 1 151 175",
  "H125",
  "V163",
  "H150",
  "A16 16 0 0 0 166 147",
  "V123",
  "Z",
].join(" ");

/** One step of the inner-face shadow: the band reaching `grow` units out. */
function certificationIconFaceShadowPath(grow: number): string {
  const radius = 16 + grow;
  const top = 57 - grow;
  const left = 58 - grow;
  const right = 166 + grow;
  return [
    // Frame: from the right gap, over the top, to the end of the left edge.
    `M${right} 115`,
    "V73",
    `A${radius} ${radius} 0 0 0 150 ${top}`,
    "H74",
    `A${radius} ${radius} 0 0 0 ${left} 73`,
    "V147",
    "H58",
    "V73",
    "A16 16 0 0 1 74 57",
    "H150",
    "A16 16 0 0 1 166 73",
    "V115",
    "Z",
    // Fragment: the inner edge of its vertical leg, between the two gaps.
    `M${right} 123`,
    "V147",
    "H166",
    "V123",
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
 * Base shadow traced from the asset: it reaches about x 12..216 at its widest,
 * sits only below the bottom stroke, is strongest in the first row under the
 * silhouette and fades within about five rows. The top edge and the vertical
 * edges carry no shadow, and the faint full-canvas band of the raster export
 * is not reproduced.
 */
export const certificationIconShadowLayers: CertificationIconShadowLayer[] = [
  { cx: 114, cy: 175.5, rx: 102, ry: 0.5, className: "fill-foreground/40" },
  { cx: 114, cy: 176.9, rx: 94, ry: 1.5, className: "fill-foreground/8" },
];

export type CertificationIconProps = {
  /** Which certification the fragment paints. Required; there is no default. */
  certification: CertificationIconId;
  /** Replaces the default size utility pair. */
  className?: string;
  /** Replaces the default `certification-icon` data slot. */
  "data-slot"?: string;
};
