import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { CertificationIcon as BarrelIcon } from "../../..";
import { certificationIds } from "../../organisms/certification-header/types";
import { CertificationIcon } from "./CertificationIcon";
import {
  certificationIconFragmentFill,
  certificationIconFragmentPath,
  certificationIconFrameFill,
  certificationIconFramePath,
  certificationIconIds,
  certificationIconRimClass,
  certificationIconRimPath,
  certificationIconRimWidth,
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

test("renders one decorative svg with the frame, the fragment, the rim and the shadow", () => {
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
  expect(paths(html)).toHaveLength(3);
  expect(ellipses(html)).toHaveLength(2);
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

test("the geometry keeps the reference box, stroke and the two gaps", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const [frame, fragment, rim] = paths(html);
  expect(rim).toContain(`d="${certificationIconRimPath}"`);
  expect(frame).toContain(`d="${certificationIconFramePath}"`);
  expect(fragment).toContain(`d="${certificationIconFragmentPath}"`);
  // Outer box x 45..177, y 45..174; stroke 13 wide, so inner x 58..164, y 58..161.
  for (const marker of ["M116 174", "45 156", "63 45", "177 63", "V115"]) {
    expect(certificationIconFramePath, marker).toContain(marker);
  }
  for (const marker of ["H164", "V63", "159 58", "58 63", "63 161", "H116"]) {
    expect(certificationIconFramePath, marker).toContain(marker);
  }
  // The fragment is the bottom-right corner arc between y 122 and x 124.
  for (const marker of ["M177 122", "159 174", "H124", "164 156", "V122"]) {
    expect(certificationIconFragmentPath, marker).toContain(marker);
  }
  // Rounded corners: outer radius 18 and inner radius 5.
  expect(certificationIconFramePath).toContain("A18 18");
  expect(certificationIconFramePath).toContain("A5 5");
  expect(certificationIconFragmentPath).toContain("A18 18");
  expect(certificationIconFragmentPath).toContain("A5 5");
});

test("the frame paints white fixed on the path and the fragment paints each id color", () => {
  const frameShapes = new Set<string>();
  const fills = new Set<string>();
  expect(certificationIconFrameFill).toBe("fill-white-00");
  for (const id of certificationIconIds) {
    const html = renderToStaticMarkup(<CertificationIcon certification={id} />);
    const [frame, fragment] = paths(html);
    expect(frame, id).toContain(`class="${certificationIconFrameFill}"`);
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

test("the inner rim and the under-edge shadow are traced from the asset", () => {
  const html = renderToStaticMarkup(<CertificationIcon certification="cc" />);
  const [frame, fragment, rim] = paths(html);
  const [edge, tail] = ellipses(html);
  expect(rim).toContain(`class="${certificationIconRimClass}"`);
  expect(rim).toContain(`stroke-width="${certificationIconRimWidth}"`);
  // The rim runs the inner contour of the frame and the fragment, which is the
  // inner rounded square between x 58..164, y 58..161 and the corner piece.
  for (const marker of [
    "M164 115",
    "A5 5 0 0 0 159 58",
    "H63",
    "63 161",
    "H116",
  ]) {
    expect(certificationIconRimPath, marker).toContain(marker);
  }
  for (const marker of ["M164 122", "159 161", "H124"]) {
    expect(certificationIconRimPath, marker).toContain(marker);
  }
  // The shadow sits under the bottom stroke only: one thin dark under-edge and
  // one wide faint tail, both behind the frame and inside the 225 canvas.
  expect(certificationIconShadowLayers).toHaveLength(2);
  expect(edge).toContain('cx="114"');
  expect(edge).toContain('cy="175.2"');
  expect(edge).toContain('ry="0.8"');
  expect(edge).toContain('class="fill-foreground/40"');
  expect(tail).toContain('rx="88"');
  expect(tail).toContain('cy="177.5"');
  expect(tail).toContain('class="fill-foreground/5"');
  for (const layer of certificationIconShadowLayers) {
    expect(layer.cy + layer.ry, layer.className).toBeLessThan(225);
  }
  // Painting order: shadow, frame fill, fragment, rim.
  expect(html.indexOf("<ellipse")).toBeLessThan(html.indexOf(frame));
  expect(html.indexOf(frame)).toBeLessThan(html.indexOf(fragment));
  expect(html.indexOf(fragment)).toBeLessThan(html.indexOf(rim));
});

test("a caller className changes the size and never the frame color", () => {
  const html = renderToStaticMarkup(
    <CertificationIcon certification="cc" className="size-10 text-red-500" />,
  );
  const [frame] = paths(html);
  expect(html).toContain('class="size-10 text-red-500"');
  expect(frame).not.toContain("text-red-500");
  expect(frame).toContain('class="fill-white-00"');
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
