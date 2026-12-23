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

/** Default utility pair. A caller-supplied `className` replaces it. */
export const certificationIconClass = "size-6 shrink-0";

export const certificationIconDefaultSlot = "certification-icon";

/**
 * Geometry traced from the shared CDN reference asset (225 x 225): one
 * rounded-square outline, stroke 13 wide, box x 45..177, y 45..174, outer
 * radius 18 and inner radius 5 (concentric corners). The ring is cut twice
 * around the bottom-right corner: the right edge breaks at y 115..122 and the
 * bottom edge breaks at x 116..124, which leaves the corner band as the
 * fragment the variants paint. The asset also shades the body toward that same
 * inner contour and drops one soft shadow under the bottom stroke; both are
 * traced below.
 */
export const certificationIconFramePath = [
  "M116 174",
  "H63",
  "A18 18 0 0 1 45 156",
  "V63",
  "A18 18 0 0 1 63 45",
  "H159",
  "A18 18 0 0 1 177 63",
  "V115",
  "H164",
  "V63",
  "A5 5 0 0 0 159 58",
  "H63",
  "A5 5 0 0 0 58 63",
  "V156",
  "A5 5 0 0 0 63 161",
  "H116",
  "Z",
].join(" ");

export const certificationIconFragmentPath = [
  "M177 122",
  "V156",
  "A18 18 0 0 1 159 174",
  "H124",
  "V161",
  "H159",
  "A5 5 0 0 0 164 156",
  "V122",
  "Z",
].join(" ");

/**
 * Inner contour of the frame and the fragment. The reference asset shades the
 * body darker toward this edge, which is the border that keeps the frame
 * readable on a light surface once the fill is white.
 */
export const certificationIconRimPath = [
  "M164 115",
  "V63",
  "A5 5 0 0 0 159 58",
  "H63",
  "A5 5 0 0 0 58 63",
  "V156",
  "A5 5 0 0 0 63 161",
  "H116",
  "M164 122",
  "V156",
  "A5 5 0 0 0 159 161",
  "H124",
].join(" ");

export const certificationIconRimClass = "fill-none stroke-foreground/15";

export const certificationIconRimWidth = 2.5;

export type CertificationIconShadowLayer = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  className: string;
};

/**
 * Soft shadow traced from the asset: a thin dark under-edge right below the
 * bottom stroke plus a wide faint tail. The top edge and the vertical edges
 * carry no shadow beyond their anti-aliased boundary, and the faint
 * full-canvas band of the raster export is not reproduced.
 */
export const certificationIconShadowLayers: CertificationIconShadowLayer[] = [
  { cx: 114, cy: 175.2, rx: 92, ry: 0.8, className: "fill-foreground/40" },
  { cx: 114, cy: 177.5, rx: 88, ry: 4, className: "fill-foreground/5" },
];

export type CertificationIconProps = {
  /** Which certification the fragment paints. Required; there is no default. */
  certification: CertificationIconId;
  /** Replaces the default size utility pair. */
  className?: string;
  /** Replaces the default `certification-icon` data slot. */
  "data-slot"?: string;
};
