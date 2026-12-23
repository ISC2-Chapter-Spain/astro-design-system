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

/** Default utility pair. A caller-supplied `className` replaces it. */
export const certificationIconClass = "size-6 shrink-0";

export const certificationIconDefaultSlot = "certification-icon";

/**
 * Geometry traced from the shared CDN reference asset (225 x 225): one
 * rounded-square outline, stroke 13 wide, box x 45..177, y 45..174, outer
 * radius 18 and inner radius 5 (concentric corners). The ring is cut twice
 * around the bottom-right corner: the right edge breaks at y 115..122 and the
 * bottom edge breaks at x 116..124, which leaves the corner band as the
 * fragment the variants paint.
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

export type CertificationIconProps = {
  /** Which certification the fragment paints. Required; there is no default. */
  certification: CertificationIconId;
  /** Replaces the default size utility pair. */
  className?: string;
  /** Replaces the default `certification-icon` data slot. */
  "data-slot"?: string;
};
