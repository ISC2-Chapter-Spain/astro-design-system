/** The nine certifications the chapter publishes, keyed as the token group names them. */
export const certificationIds = [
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

export type CertificationId = (typeof certificationIds)[number];

/** Foreground pair of a certification band. `dark` is near-black text, `light` is white text. */
export type CertificationForeground = "dark" | "light";

/**
 * Foreground pairing per certification, shipped as data (ADR 0005).
 * ISC2's own pairing is the first choice; it flips where white on the band fails AA for
 * normal text, which is SSCP, ISSAP and ISSEP.
 */
export const certificationForeground: Record<
  CertificationId,
  CertificationForeground
> = {
  cc: "dark",
  sscp: "dark",
  cissp: "light",
  ccsp: "light",
  cgrc: "light",
  csslp: "dark",
  issap: "dark",
  issep: "dark",
  issmp: "light",
};

const certificationBackground: Record<CertificationId, string> = {
  cc: "bg-certification-cc",
  sscp: "bg-certification-sscp",
  cissp: "bg-certification-cissp",
  ccsp: "bg-certification-ccsp",
  cgrc: "bg-certification-cgrc",
  csslp: "bg-certification-csslp",
  issap: "bg-certification-issap",
  issep: "bg-certification-issep",
  issmp: "bg-certification-issmp",
};

const certificationForegroundClass: Record<CertificationForeground, string> = {
  dark: "text-foreground",
  light: "text-background",
};

const certificationHeaderClass = [
  "w-full",
  "grid",
  "gap-4",
  "px-6",
  "py-8",
  "sm:px-10",
  "sm:py-12",
] as const;

export type CertificationHeaderProps = {
  /** Certification whose own color paints the band. No free-form color. */
  certification: CertificationId;
  /** Certification name, rendered as real text. The caller supplies the language. */
  title: string;
  /** Page action label. The caller supplies the language. */
  actionLabel: string;
  /** Page action target. */
  actionHref: string;
  /** Optional supporting line under the name. */
  description?: string;
  /** Id of the title. Generated when omitted. */
  id?: string;
  /** Layout class only. The band color belongs to the certification. */
  className?: string;
};

/** Class string for the certification band, its foreground and its inset. */
export function certificationHeaderVariants({
  certification,
  className,
}: Pick<CertificationHeaderProps, "certification" | "className">): string {
  return [
    ...certificationHeaderClass,
    certificationBackground[certification],
    certificationForegroundClass[certificationForeground[certification]],
    className,
  ]
    .filter((entry): entry is string => Boolean(entry))
    .join(" ");
}
