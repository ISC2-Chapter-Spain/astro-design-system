import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { CertificationIcon as BarrelIcon } from "../../..";
import { certificationIds } from "../../organisms/certification-header/types";
import { CertificationIcon } from "./CertificationIcon";
import {
  certificationIconEdgeGradientStops,
  certificationIconFaceShadowClass,
  certificationIconFaceShadowPaths,
  certificationIconFragmentFill,
  certificationIconFragmentPath,
  certificationIconFrameGradientStops,
  certificationIconFramePath,
  certificationIconIds,
  certificationIconShadowLayers,
  certificationIconStrokeWidth,
} from "./types";

const baseFramePath =
  "M68 42.5 H157 C171.6 42.5 181.5 52.6 181.5 67 V112.5 H169 V69.5 C169 61.4 164.5 56.5 156 56.5 H69 C60.6 56.5 56 61.5 56 69.5 V151.5 C56 159.2 60.8 164 69 164 H112.5 V176 H68 C53.5 176 43.5 166.2 43.5 151.5 V67 C43.5 52.3 53.5 42.5 68 42.5Z";

const baseFragmentPath =
  "M122 164 H156 C164.2 164 169 159.2 169 151.5 V122 H181.5 V153 C181.5 167.5 171.4 176 157 176 H122 Z";

function paths(markup: string): string[] {
  return markup.match(/<path\b[^>]*>/g) ?? [];
}

function ellipses(markup: string): string[] {
  return markup.match(/<ellipse\b[^>]*>/g) ?? [];
}

function gradients(markup: string): string[] {
  return markup.match(/<linearGradient\b[\s\S]*?<\/linearGradient>/g) ?? [];
}

function stopColors(gradient: string): string[] {
  return [...gradient.matchAll(/stop-color="([^"]*)"/g)].map(
    (match) => match[1] ?? "",
  );
}

function stopOffsets(gradient: string): number[] {
  return [...gradient.matchAll(/offset="([^"]*)"/g)].map((match) =>
    Number(match[1]),
  );
}

function gradientIds(markup: string): string[] {
  return [...markup.matchAll(/<linearGradient[^>]*\bid="([^"]*)"/g)].map(
    (match) => match[1] ?? "",
  );
}

function declaredId(markup: string): string {
  return markup.match(/data-slot="([^"]*)"/)?.[1] ?? "";
}

test("renders one decorative svg with the frame, the fragment, two gradients and both shadows", () => {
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
  // Two gradient defs and nothing else: no filter, clip path, mask or blot.
  expect(gradients(html)).toHaveLength(2);
  expect(html).not.toMatch(/<(filter|clipPath|mask|radialGradient|image)/);
  expect(html).not.toContain("feGaussianBlur");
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

test("the geometry carries the base asset paths verbatim", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const [frame, fragment] = paths(html);
  expect(certificationIconFramePath).toBe(baseFramePath);
  expect(certificationIconFragmentPath).toBe(baseFragmentPath);
  expect(frame).toContain(`d="${baseFramePath}"`);
  expect(fragment).toContain(`d="${baseFragmentPath}"`);
  // Outer box x 43.5..181.5, y 42.5..176 with corner radius 24.5; inner
  // window x 56..169, y 56.5..164 with corner radius 13.
  for (const marker of [
    "M68 42.5",
    "C171.6 42.5 181.5 52.6 181.5 67",
    "V112.5",
    "H169",
    "V69.5",
    "C169 61.4 164.5 56.5 156 56.5",
    "H69",
    "C60.6 56.5 56 61.5 56 69.5",
    "V151.5",
    "C56 159.2 60.8 164 69 164",
    "H112.5",
    "V176",
    "H68",
    "C53.5 176 43.5 166.2 43.5 151.5",
    "V67",
  ]) {
    expect(baseFramePath, marker).toContain(marker);
  }
  // The fragment is the lower-right quarter between the right gap at
  // y 112.5..122 and the bottom gap at x 112.5..122.
  for (const marker of [
    "M122 164",
    "H156",
    "C164.2 164 169 159.2 169 151.5",
    "V122",
    "H181.5",
    "V153",
    "C181.5 167.5 171.4 176 157 176",
    "H122",
  ]) {
    expect(baseFragmentPath, marker).toContain(marker);
  }
});

test("the frame fill and the edge stroke are the two base gradients on tokens", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const [frameGradient, edgeGradient] = gradients(html);
  const ids = gradientIds(html);
  expect(ids).toHaveLength(2);
  expect(ids[0]).not.toBe(ids[1]);
  expect(frameGradient).toContain(`id="${ids[0]}"`);
  expect(frameGradient).toContain('x1="0"');
  expect(frameGradient).toContain('y1="0"');
  expect(frameGradient).toContain('x2="0"');
  expect(frameGradient).toContain('y2="1"');
  expect(edgeGradient).toContain(`id="${ids[1]}"`);
  expect(edgeGradient).toContain('x1="0"');
  expect(edgeGradient).toContain('y1="0"');
  expect(edgeGradient).toContain('x2="1"');
  expect(edgeGradient).toContain('y2="1"');
  expect(stopOffsets(frameGradient)).toEqual([0, 0.48, 1]);
  expect(stopOffsets(edgeGradient)).toEqual([0, 0.42, 1]);
  expect(stopColors(frameGradient)).toEqual(
    certificationIconFrameGradientStops.map((stop) => stop.color),
  );
  expect(stopColors(edgeGradient)).toEqual(
    certificationIconEdgeGradientStops.map((stop) => stop.color),
  );
  // Every stop reads a token custom property: white at both frame ends, the
  // muted neutral at its middle, and light-to-dark neutrals around the white
  // middle of the edge gradient.
  expect(certificationIconFrameGradientStops).toEqual([
    { offset: 0, color: "var(--white-00)" },
    { offset: 0.48, color: "var(--muted)" },
    { offset: 1, color: "var(--white-00)" },
  ]);
  expect(certificationIconEdgeGradientStops).toEqual([
    { offset: 0, color: "var(--border)" },
    { offset: 0.42, color: "var(--white-00)" },
    { offset: 1, color: "var(--ring)" },
  ]);
  for (const gradient of [frameGradient, edgeGradient]) {
    expect(gradient).not.toMatch(/#[0-9a-fA-F]{3,8}/);
  }
  const [frame, fragment] = paths(html);
  expect(frame).toContain(`fill="url(#${ids[0]})"`);
  expect(frame).toContain(`stroke="url(#${ids[1]})"`);
  expect(fragment).toContain(`stroke="url(#${ids[1]})"`);
});

test("the fragment alone paints each certification color", () => {
  const frameShapes = new Set<string>();
  const fills = new Set<string>();
  for (const id of certificationIconIds) {
    const html = renderToStaticMarkup(<CertificationIcon certification={id} />);
    const [frame, fragment] = paths(html);
    expect(frame, id).toMatch(/fill="url\(#[^"]*\)"/);
    expect(frame, id).not.toMatch(/fill="var\(--certification/);
    const fill = fragment.match(/fill="([^"]*)"/)?.[1] ?? "";
    expect(fill, id).toBe(`var(--certification-${id})`);
    expect(certificationIconFragmentFill[id], id).toBe(fill);
    frameShapes.add(frame.replace(/url\(#[^)]*\)/g, "url(#gradient)"));
    fills.add(fill);
  }
  expect(frameShapes.size).toBe(1);
  expect(fills.size).toBe(9);
});

test("both frame paths carry the 1.2-unit edge stroke and no vector-effect", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const [frame, fragment] = paths(html);
  expect(certificationIconStrokeWidth).toBe(1.2);
  for (const shape of [frame, fragment]) {
    expect(shape).toContain(`stroke-width="${certificationIconStrokeWidth}"`);
    expect(shape).not.toContain("vector-effect");
  }
  // The edge scales with the 225 grid: about 1.2 px at a 225 px render.
  expect(certificationIconStrokeWidth / 225).toBeGreaterThan(0);
});

test("the inner-face shadow sits on the top and side bands and the fragment leg, not under the window", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const bands = paths(html).slice(2);
  expect(certificationIconFaceShadowClass).toBe("fill-foreground/5");
  expect(bands).toHaveLength(3);
  for (const [index, band] of bands.entries()) {
    const grow = index + 1;
    expect(band).toContain(`class="${certificationIconFaceShadowClass}"`);
    // Each band reaches one unit further from the inner window than the last:
    // left 56-grow, right 169+grow, top 56.5-grow, corner radius 13+grow.
    expect(band).toContain(`M${169 + grow} 112.5`);
    expect(band).toContain("V69.5");
    expect(band).toContain(
      `A${13 + grow} ${13 + grow} 0 0 0 156 ${56.5 - grow}`,
    );
    expect(band).toContain("H69");
    expect(band).toContain(
      `A${13 + grow} ${13 + grow} 0 0 0 ${56 - grow} 69.5`,
    );
    expect(band).toContain("V151");
    // Inner boundary back along the window contour, so nothing spills into it.
    expect(band).toContain("H56 V69.5 A13 13 0 0 1 69 56.5 H156");
    expect(band).toContain("A13 13 0 0 1 169 69.5 V112.5 Z");
    // The fragment leg contributes its own band between the two gaps.
    expect(band).toContain(`M${169 + grow} 122 V151 H169 V122 Z`);
    // Nothing on the bottom band under the window at y 164.
    expect(band).not.toContain("164");
  }
  expect(certificationIconFaceShadowPaths).toHaveLength(3);
});

test("the base shadow is a thin ellipse pair below the bottom stroke only", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const [edge, tail] = ellipses(html);
  expect(edge).toContain('cx="112.5"');
  expect(edge).toContain('cy="176.5"');
  expect(edge).toContain('rx="100"');
  expect(edge).toContain('ry="0.5"');
  expect(edge).toContain('class="fill-foreground/40"');
  expect(tail).toContain('cx="112.5"');
  expect(tail).toContain('rx="92"');
  expect(tail).toContain('cy="178.2"');
  expect(tail).toContain('ry="1.6"');
  expect(tail).toContain('class="fill-foreground/8"');
  expect(certificationIconShadowLayers).toHaveLength(2);
  for (const layer of certificationIconShadowLayers) {
    // Widest reach x 12.5..212.5, below the bottom stroke at y 176, inside canvas.
    expect(layer.cx - layer.rx, layer.className).toBeGreaterThanOrEqual(12);
    expect(layer.cx + layer.rx, layer.className).toBeLessThanOrEqual(216);
    expect(layer.cy - layer.ry, layer.className).toBeGreaterThanOrEqual(176);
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

test("two icons in one document carry four distinct gradient ids", () => {
  const html = renderToStaticMarkup(
    <>
      <CertificationIcon certification="cc" />
      <CertificationIcon certification="cissp" />
    </>,
  );
  const ids = gradientIds(html);
  expect(ids).toHaveLength(4);
  expect(new Set(ids).size).toBe(4);
  // Every reference resolves to an id the same document defines.
  const referenced = [...html.matchAll(/url\(#([^)]*)\)/g)].map(
    (match) => match[1] ?? "",
  );
  expect(referenced.length).toBeGreaterThan(0);
  for (const reference of referenced) {
    expect(ids, reference).toContain(reference);
  }
});

test("a caller className changes the size and never the frame paint", () => {
  const html = renderToStaticMarkup(
    <CertificationIcon certification="cc" className="size-10 text-red-500" />,
  );
  const [frame] = paths(html);
  expect(html).toContain('class="size-10 text-red-500"');
  expect(frame).not.toContain("text-red-500");
  expect(frame).not.toContain("class=");
  expect(frame).toMatch(/fill="url\(#[^"]*\)"/);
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
