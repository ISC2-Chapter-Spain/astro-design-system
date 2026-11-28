import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { MissionSection } from "./MissionSection";

const chapter = {
  id: "mission",
  title: "Misión",
  description: "Impulsar la ciberseguridad en España.",
  objectives: [
    { title: "Formación", text: "Cursos y talleres." },
    { title: "Comunidad", text: "Encuentros del capítulo." },
  ],
  actionLabel: "Únete",
} as const;

test("names the mission and lists its objectives", () => {
  const html = renderToStaticMarkup(<MissionSection {...chapter} />);
  expect(html).toContain('data-slot="mission-section"');
  expect(html).toMatch(
    /<section(?=[^>]*aria-labelledby="mission")(?=[^>]*bg-background)(?=[^>]*w-full)[^>]*>/,
  );
  expect(html).toMatch(
    /<h2(?=[^>]*id="mission")(?=[^>]*text-foreground)[^>]*>Misión<\/h2>/,
  );
  expect(html).toContain(">Impulsar la ciberseguridad en España.<");
  expect(html).toContain("text-foreground");
  expect(html).toContain("<ul");
  expect(html).toContain("list-disc");
  expect(html).toMatch(/<h3(?=[^>]*text-foreground)[^>]*>Formación<\/h3>/);
  expect(html).toContain(">Cursos y talleres.<");
  expect(html).toMatch(/<h3(?=[^>]*text-foreground)[^>]*>Comunidad<\/h3>/);
  expect(html).toContain(">Encuentros del capítulo.<");
  expect(html).toMatch(
    /<button(?=[^>]*type="button")(?=[^>]*bg-primary)[^>]*>Únete<\/button>/,
  );
  expect(html).toContain("focus-visible:ring-ring");
  const section = html.match(/<section[^>]*>/)?.[0] ?? "";
  expect(section).not.toContain("style=");
  const button = html.match(/<button[^>]*>/)?.[0] ?? "";
  expect(button).not.toContain("style=");
  expect(html.match(/<h3/g)?.length).toBe(2);
});

test("omits the list when there are no objectives", () => {
  const html = renderToStaticMarkup(
    <MissionSection
      id="mission"
      title="Misión"
      description="Impulsar la ciberseguridad en España."
      objectives={[]}
      actionLabel="Únete"
    />,
  );
  expect(html).not.toContain("<ul");
  expect(html).not.toContain(">Formación<");
  expect(html).toContain(">Únete<");
});

test("omits the action when it has no label", () => {
  const html = renderToStaticMarkup(
    <MissionSection
      id="mission"
      title="Misión"
      description="Impulsar la ciberseguridad en España."
      objectives={chapter.objectives}
    />,
  );
  expect(html).not.toContain("<button");
  expect(html).not.toContain(">Únete<");
  expect(html).toContain(">Formación<");
});

test("renders the same mission in English", () => {
  const html = renderToStaticMarkup(
    <MissionSection
      id="purpose"
      title="Mission"
      description="Advance cybersecurity in Spain."
      objectives={[
        { title: "Training", text: "Courses and workshops." },
        { title: "Community", text: "Chapter meetings." },
      ]}
      actionLabel="Join"
    />,
  );
  expect(html).toContain('aria-labelledby="purpose"');
  expect(html).toContain(">Mission<");
  expect(html).toContain(">Advance cybersecurity in Spain.<");
  expect(html).toContain(">Training<");
  expect(html).toContain(">Courses and workshops.<");
  expect(html).toContain(">Community<");
  expect(html).toContain(">Chapter meetings.<");
  expect(html).toContain(">Join<");
  expect(html).not.toContain("Misión");
  expect(html).not.toContain("Impulsar");
  expect(html).not.toContain("Formación");
  expect(html).not.toContain("Cursos");
  expect(html).not.toContain("Comunidad");
  expect(html).not.toContain("Encuentros");
  expect(html).not.toContain("Únete");
});

test("mission section source does not ship product copy or a raw color", () => {
  const directory = path.dirname(new URL(import.meta.url).pathname);
  for (const file of ["types.ts", "MissionSection.tsx"]) {
    const text = readFileSync(path.join(directory, file), "utf8");
    expect(text, file).not.toMatch(/\d+px|#[0-9a-fA-F]{3,8}/);
    expect(text, file).not.toMatch(
      /primitive\.(color|space|font|radius|duration|easing)|semantic\.(color|font|radius|spacing)/,
    );
    expect(text, file).not.toMatch(
      /["'](Misión|Impulsar|Formación|Cursos|Comunidad|Encuentros|Únete|Mission|Advance|Training|Courses|Community|Chapter meetings|Join)["']/,
    );
  }
});
