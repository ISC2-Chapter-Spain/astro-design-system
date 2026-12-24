import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { CertificationIcon as BarrelIcon } from "../../..";
import { certificationIds } from "../../organisms/certification-header/types";
import { CertificationIcon } from "./CertificationIcon";
import {
  certificationIconBorderClass,
  certificationIconBorderWidth,
  certificationIconFaceShadowClass,
  certificationIconFaceShadowPaths,
  certificationIconFragmentFill,
  certificationIconFragmentPath,
  certificationIconFrameFill,
  certificationIconFramePath,
  certificationIconIds,
  certificationIconShadowLayers,
} from "./types";

function paths(markup: string): string[] {
  return markup.match(/<path\b[^>]*>/g) ?? [];
}

function ellipses(markup: string): string[] {
  return markup.match(/<ellipse\b[^>]*>/g) ?? [];
}

function declaredId(markup: string): string {
  return markup.match(/data-slot="([^"]*)"/)?.[1] ?? "";
}

test("renders one decorative svg with the frame, the fragment, the border and both shadows", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  expect(html.startsWith("<svg")).toBe(true);
  expect(html).toContain('viewBox="0 0 225 225"');
  expect(html).toContain('aria-hidden="true"');
  expect(html).toContain('focusable="false"');
  expect(declaredId(html)).toBe("certification-icon");
  expect(html).not.toContain("<title");
  expect(html).not.toContain('role="img"');
  expect(html).not.toContain("style=");
  expect(html).not.toMatch(/\swidth="/);
  expect(html).not.toMatch(/\sheight="/);
  // Frame, fragment and the three inner-face shadow bands.
  expect(paths(html)).toHaveLength(2 + certificationIconFaceShadowPaths.length);
  expect(ellipses(html)).toHaveLength(2);
  // The shadows are plain geometry: no filter, clip path, mask or gradient id.
  expect(html).not.toMatch(
    /<(filter|clipPath|mask|linearGradient|radialGradient)/,
  );
  expect(html).not.toContain("url(#");
});

test("a caller-supplied data-slot and className replace the defaults", () => {
  const html = renderToStaticMarkup(
    <CertificationIcon
      certification="cc"
      data-slot="cert"
      className="size-10"
    />,
  );
  expect(declaredId(html)).toBe("cert");
  expect(html).toContain('class="size-10"');
  expect(html).not.toContain("size-6");
});

test("the geometry traces the reference box, band, window and both gaps", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const [frame, fragment] = paths(html);
  expect(frame).toContain(`d="${certificationIconFramePath}"`);
  expect(fragment).toContain(`d="${certificationIconFragmentPath}"`);
  // Outer box x 45..178, y 45..175; inner window x 58..166, y 57..163.
  for (const marker of [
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
  ]) {
    expect(certificationIconFramePath, marker).toContain(marker);
  }
  // The fragment is the corner piece between the right gap at y 115..123 and
  // the bottom gap at x 116..125.
  for (const marker of [
    "M178 123",
    "V148",
    "A27 27 0 0 1 151 175",
    "H125",
    "V163",
    "H150",
    "A16 16 0 0 0 166 147",
    "V123",
  ]) {
    expect(certificationIconFragmentPath, marker).toContain(marker);
  }
  // Outer radius 27 and inner radius 16 on both filled shapes.
  for (const traced of [
    certificationIconFramePath,
    certificationIconFragmentPath,
  ]) {
    expect(traced).toContain("A27 27");
    expect(traced).toContain("A16 16");
  }
  // The measured corner arc crosses the diagonal at 45 + 27 * (1 - 1/sqrt 2),
  // which is 52.9 on the raster and deeper than the 50.3 of a radius of 18.
  expect(45 + 27 * (1 - Math.SQRT1_2)).toBeCloseTo(52.9, 1);
  expect(58 + 16 * (1 - Math.SQRT1_2)).toBeCloseTo(62.7, 1);
});

test("the frame paints white fixed on the path and the fragment paints each id color", () => {
  const frameShapes = new Set<string>();
  const fills = new Set<string>();
  expect(certificationIconFrameFill).toBe("fill-white-00");
  for (const id of certificationIconIds) {
    const html = renderToStaticMarkup(<CertificationIcon certification={id} />);
    const [frame, fragment] = paths(html);
    expect(frame, id).toContain(
      `class="${certificationIconFrameFill} ${certificationIconBorderClass}"`,
    );
    expect(frame, id).not.toContain("fill-current");
    const fill = fragment.match(/fill="([^"]*)"/)?.[1] ?? "";
    expect(fill, id).toBe(`var(--certification-${id})`);
    expect(certificationIconFragmentFill[id], id).toBe(fill);
    expect(frame).not.toMatch(/fill="/);
    frameShapes.add(frame);
    fills.add(fill);
  }
  expect(frameShapes.size).toBe(1);
  expect(fills.size).toBe(9);
});

test("both filled shapes carry a one-pixel black border on every edge", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const [frame, fragment] = paths(html);
  expect(certificationIconBorderClass).toBe("stroke-black-100");
  expect(certificationIconBorderWidth).toBe(1);
  for (const shape of [frame, fragment]) {
    expect(shape).toContain(`stroke-width="${certificationIconBorderWidth}"`);
    expect(shape).toContain('vector-effect="non-scaling-stroke"');
    expect(shape).toContain(certificationIconBorderClass);
  }
  // The border follows the whole silhouette: the frame closes around the
  // window and the top of the right gap and the left of the bottom gap, and
  // the fragment closes around the other two gap edges.
  expect(certificationIconFramePath).toContain("V115 H166");
  expect(certificationIconFramePath).toContain("A16 16 0 0 0 58 73");
  expect(certificationIconFramePath).toContain("H116 Z");
  expect(certificationIconFragmentPath).toContain("V123 Z");
  expect(certificationIconFragmentPath).toContain("H125 V163");
});

test("the inner-face shadow sits on the top and side bands and the fragment leg, not under the window", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const bands = paths(html).slice(2);
  expect(certificationIconFaceShadowClass).toBe("fill-foreground/5");
  expect(bands).toHaveLength(3);
  for (const [index, band] of bands.entries()) {
    const grow = index + 1;
    expect(band).toContain(`class="${certificationIconFaceShadowClass}"`);
    // Each band reaches one unit further from the inner contour than the last:
    // left 58-grow, right 166+grow, top 57-grow.
    expect(band).toContain(`M${166 + grow} 115`);
    expect(band).toContain(`A${16 + grow} ${16 + grow} 0 0 0 150 ${57 - grow}`);
    expect(band).toContain(`A${16 + grow} ${16 + grow} 0 0 0 ${58 - grow} 73`);
    // Inner boundary back along the window contour, so nothing spills into it.
    expect(band).toContain("H58 V73 A16 16 0 0 1 74 57 H150");
    expect(band).toContain("V115 Z");
    // The fragment leg contributes its own band between the two gaps.
    expect(band).toContain(`M${166 + grow} 123 V147 H166 V123 Z`);
    // Nothing on the bottom band under the window.
    expect(band).not.toContain("163");
  }
  expect(certificationIconFaceShadowPaths).toHaveLength(3);
});

test("the base shadow is a thin ellipse pair below the bottom stroke only", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const [edge, tail] = ellipses(html);
  expect(edge).toContain('cx="114"');
  expect(edge).toContain('cy="175.5"');
  expect(edge).toContain('rx="102"');
  expect(edge).toContain('ry="0.5"');
  expect(edge).toContain('class="fill-foreground/40"');
  expect(tail).toContain('rx="94"');
  expect(tail).toContain('cy="176.9"');
  expect(tail).toContain('ry="1.5"');
  expect(tail).toContain('class="fill-foreground/8"');
  expect(certificationIconShadowLayers).toHaveLength(2);
  for (const layer of certificationIconShadowLayers) {
    // Widest reach x 12..216, below the bottom stroke at y 175 and inside canvas.
    expect(layer.cx - layer.rx, layer.className).toBeGreaterThanOrEqual(12);
    expect(layer.cx + layer.rx, layer.className).toBeLessThanOrEqual(216);
    expect(layer.cy - layer.ry, layer.className).toBeGreaterThanOrEqual(175);
    expect(layer.cy + layer.ry, layer.className).toBeLessThan(225);
  }
  // Painting order: base shadow, frame, fragment, inner-face shadow.
  expect(html.indexOf("<ellipse")).toBeLessThan(html.indexOf(paths(html)[0]));
  expect(html.indexOf(paths(html)[0])).toBeLessThan(
    html.indexOf(paths(html)[1]),
  );
  expect(html.indexOf(paths(html)[1])).toBeLessThan(
    html.indexOf(paths(html)[2]),
  );
});

test("a caller className changes the size and never the frame color", () => {
  const html = renderToStaticMarkup(
    <CertificationIcon certification="cc" className="size-10 text-red-500" />,
  );
  const [frame] = paths(html);
  expect(html).toContain('class="size-10 text-red-500"');
  expect(frame).not.toContain("text-red-500");
  expect(frame).toContain(
    `class="${certificationIconFrameFill} ${certificationIconBorderClass}"`,
  );
  expect(frame).not.toMatch(/\bfill="|fill-current/);
});

test("the atom id list matches the header module and rejects a foreign id", () => {
  expect([...certificationIconIds]).toEqual([...certificationIds]);
  expect(() =>
    renderToStaticMarkup(
      <CertificationIcon certification={"hcissp" as "cc"} />,
    ),
  ).toThrow(/not supported/);
});

test("the barrel exports the same component", () => {
  expect(BarrelIcon).toBe(CertificationIcon);
});

test("the atom source uses no raw color, no px step and no higher tier import", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "CertificationIcon.tsx", "index.ts"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /from "\.\.\/\.\.\/(atoms|molecules|organisms|templates|pages)/,
    );
  }
});
