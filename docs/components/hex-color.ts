/** Minimum contrast for body text, WCAG 2.x AA. */
export const WCAG_AA_CONTRAST = 4.5;

/** Below this the literal underline is too faint to read on the canvas. */
export const UNDERLINE_VISIBLE_CONTRAST = 1.5;

type HexColorErrorCode =
  | "invalid-hex"
  | "invalid-background"
  | "unreachable-contrast";

/** Named failure for an unreadable input or an unreachable contrast goal. */
export class HexColorError extends Error {
  readonly code: HexColorErrorCode;

  constructor(code: HexColorErrorCode, message: string) {
    super(message);
    this.name = "HexColorError";
    this.code = code;
  }
}

/** Result of resolving one literal against one background. */
export type HexColorResolution = {
  /** The literal as the caller wrote it, which stays the visible text. */
  literal: string;
  /** The colour the text paints with: the literal, or a darkened sibling. */
  textColor: string;
  /** Contrast ratio between the painted text and the background. */
  ratio: number;
  /** Contrast ratio between the untouched literal and the background. */
  literalRatio: number;
};

const hexPattern = /^#[0-9a-fA-F]{6}$/;

function parseHex(
  value: unknown,
  code: HexColorErrorCode,
  label: string,
): number[] {
  if (typeof value !== "string" || !hexPattern.test(value)) {
    throw new HexColorError(
      code,
      `${label} must be a six-digit hex colour such as #3f8e44; received ${JSON.stringify(value)}.`,
    );
  }
  const digits = value.slice(1);
  return [0, 2, 4].map((offset) =>
    Number.parseInt(digits.slice(offset, offset + 2), 16),
  );
}

function formatHex(channels: number[]): string {
  return `#${channels
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")}`;
}

function relativeLuminance(channels: number[]): number {
  const linear = channels.map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastFromLuminance(first: number, second: number): number {
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

function scaleTowardBlack(channels: number[], permille: number): number[] {
  return channels.map((channel) => Math.round((channel * permille) / 1000));
}

/**
 * Resolve one hex literal against a background.
 * The literal paints as text unchanged when it already reaches AA; otherwise
 * the same hue darkens toward black just enough to reach AA.
 * Pure: same inputs, same resolution.
 */
export function resolveHexColor(
  hex: unknown,
  background: unknown = "#ffffff",
): HexColorResolution {
  const literalChannels = parseHex(hex, "invalid-hex", "value");
  const backgroundChannels = parseHex(
    background,
    "invalid-background",
    "background",
  );
  if (typeof hex !== "string") {
    throw new HexColorError("invalid-hex", "value must be a string.");
  }
  const literal = hex;
  const backgroundLuminance = relativeLuminance(backgroundChannels);
  const literalLuminance = relativeLuminance(literalChannels);
  const literalRatio = contrastFromLuminance(
    literalLuminance,
    backgroundLuminance,
  );

  if (literalRatio >= WCAG_AA_CONTRAST) {
    return {
      literal,
      textColor: formatHex(literalChannels),
      ratio: literalRatio,
      literalRatio,
    };
  }

  let best: { textColor: string; ratio: number } | null = null;
  let low = 0;
  let high = 1000;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidate = scaleTowardBlack(literalChannels, mid);
    const ratio = contrastFromLuminance(
      relativeLuminance(candidate),
      backgroundLuminance,
    );
    if (ratio >= WCAG_AA_CONTRAST) {
      best = { textColor: formatHex(candidate), ratio };
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  if (best === null) {
    throw new HexColorError(
      "unreachable-contrast",
      `No darkening of ${literal} reaches ${WCAG_AA_CONTRAST}:1 against ${String(background)}.`,
    );
  }

  return {
    literal,
    textColor: best.textColor,
    ratio: best.ratio,
    literalRatio,
  };
}
