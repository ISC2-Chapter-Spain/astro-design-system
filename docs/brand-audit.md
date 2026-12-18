# Brand audit

Status: recorded, not signed off. No token values are shipped from this document. Sign-off is [#93](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/93), and brand use is permitted for chapter matters under [ADR 0004](adr/0004-isc2-brand-use-permission.md).

Nothing below is a chosen primary. Conflicts are listed and left open.

## Brand use permission

ISC2 permits the chapter to use its brand in this design system for chapter matters, and no wider: the
grant's wording is "exclusively for chapter matters" (stated in Spanish as "exclusivamente para temas
del Capítulo"). [ADR 0004](adr/0004-isc2-brand-use-permission.md) records it as the written OK that
[#93](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/93) asks for.

That permission is not the token sign-off. The audit review by Alejandro Cadarso and the contested
green ([#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94)) are still open, so
the values below stay unsigned and `primitive.color.brand.500` stays provisional.

## Certification marks

The certification marks are not bundled. ISC2 licenses them to certified individuals only, and its
regulations forbid using a mark "on any product or product-related material"; the chapter's own mark
license covers the ISC2 word and the chapter logo for affiliation, not the nine certification marks.
[ADR 0006](adr/0006-certification-marks-not-bundled.md) records the quoted terms and closes
[#371](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/371).

## Sources

Sampled 2026-11-24.

| Source                                                                                                                        | What it is                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ISC2 Brand Guidelines PDF](https://www.isc2.org/-/media/Project/ISC2/Main/Media/policies/ISC2-Brand-Guidelines_v7_82023.pdf) | Cover reads “Version 8 August 2023”. The file name says `v7_82023`. Both facts are recorded. Hex values below are copied from that PDF text extract. |
| [isc2.org](https://www.isc2.org/)                                                                                             | Live homepage. Domain-card colors in the page JSON. No `font-family` string was present in the fetched HTML.                                         |
| [isc2chapter-spain.com](https://www.isc2chapter-spain.com)                                                                    | Live chapter homepage (Google Sites).                                                                                                                |
| [Newsletter Número 4](https://www.isc2chapter-spain.com/newsletter/2024/numero-4)                                             | Published newsletter page on the same site. No separate email HTML file was in this repo.                                                            |

Brand contact printed in the PDF: Brand@isc2.org.

## Logo and wordmark

From the Brand Guidelines. The primary logo is the ISC2 wordmark with the green baseline dash. Four variations are approved, and no others:

| Variation           | Use named in the PDF                     |
| ------------------- | ---------------------------------------- |
| Full-color          | Default                                  |
| Black               | 1-color printing only                    |
| Full-color knockout | Approved knockout                        |
| White knockout      | 1-color printing and very small use only |

Clear space is at least 1/2 of the wordmark height on each side. Minimum size is 1/2 inch wide in print and 65 pixels wide on screen.

Approved logo backgrounds named in the PDF:

- Full-color on white
- Full-color knockout on ISC2 Rich Black
- White knockout on ISC2 Green
- Full-color on ISC2 Gray

Do not recolor the logo, place it in a shape, warp it, add effects, put it on a busy background, or use a low-contrast color. The PDF says the “2” is not readable at small sizes.

Certification lockups should prefer the versions that include the ISC2 identity. Standalone certification marks are support graphics when the full name is already known. Credly badge minimum size in the PDF is 600×600. Certification colors are not general UI colors. See [#96](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/96).

## Palette

Hex values are copied from the source. They are not averaged.

### PDF primary

The PDF names ISC2 Green, ISC2 Gray, and ISC2 Rich Black as the primary brand colors.

| Name            | Hex       | RGB in the PDF | Other print values in the PDF                  |
| --------------- | --------- | -------------- | ---------------------------------------------- |
| ISC2 Green      | `#3f8e44` | 63, 142, 68    | CMYK 78, 22, 99, 7. Pantone 2426 C / 2426 U    |
| ISC2 Gray       | `#EBEBEB` | 235, 235, 235  | CMYK 0, 0, 0, 8. Described as 8% Rich Black    |
| ISC2 Rich Black | `#000000` | 0, 0, 0        | CMYK 76, 65, 66, 90. Pantone 419 C / Black 6 U |

Related dark colors on the same PDF pages, not labeled as the three primaries:

| Name       | Hex       | RGB in the PDF |
| ---------- | --------- | -------------- |
| Dark Green | `#242e21` | 36, 46, 33     |
| Dark Blue  | `#152932` | 21, 41, 50     |
| Dark Gray  | `#33333a` | 51, 51, 58     |

### PDF secondary accents

The PDF says Lime, Cornflower, and Marigold are accents, not replacements for the primary palette.

| Name       | Hex       | RGB in the PDF |
| ---------- | --------- | -------------- |
| Lime       | `#9AC23C` | 154, 194, 60   |
| Cornflower | `#5466AE` | 84, 102, 174   |
| Marigold   | `#ECC623` | 236, 198, 35   |
| Steel      | `#88C0C1` | 136, 192, 193  |

Steel is named in the PDF accessibility diagram and in the certification pages. It is not listed in the sentence that defines the three secondary accents.

The DS adopts Lime `#9AC23C` and nothing else from this group: it ships as `primitive.color.lime.500` and backs `extension.color.brand-on-dark`, the footer heading colour, at 9.57:1 on `neutral.950` ([ADR 0007](docs/adr/0007-secondary-lime-for-footer-headings.md)). Cornflower, Marigold, and Steel stay out of the palette.

### PDF certification colors

Each color is assigned to one certification and “should only be used in marketing communications for that certification.” [#96](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/96) decided to include a certification palette in package v1; the shipped group takes the nine live isc2.org values recorded below, and these seven PDF rows stay as the PDF record ([ADR 0005](docs/adr/0005-certification-color-set-and-foreground-pairing.md)).

| Certification | Name in the PDF | Hex       |
| ------------- | --------------- | --------- |
| CISSP         | ISC2 Green      | `#3f8e44` |
| CC            | Lime            | `#9AC23C` |
| SSCP          | Tangerine       | `#F07133` |
| CSSLP         | Marigold        | `#ECC623` |
| CCSP          | Cobalt          | `#0099d7` |
| CGRC          | Cornflower      | `#5466AE` |
| HCISSP        | Azalea          | `#C64588` |

The PDF also shows five colors “for future certification branding only” that “should never be used for anything else within the brand”: `#66205A`, `#C52A33`, `#C7A9D0`, `#279595`, `#F7A685`. They are not assigned to a current certification in the extract.

### Chapter site and newsletter pages

Observed CSS on the chapter homepage. `rgba(0, 104, 82, 1)` is the same 8-bit color as `#006852`. The hex is that conversion, not a second published swatch.

| Observed use                                  | Value                             |
| --------------------------------------------- | --------------------------------- |
| Region background and several theme fills     | `rgba(0, 104, 82, 1)` / `#006852` |
| Visited link                                  | `rgba(0, 83, 66, 1)` / `#005342`  |
| One bold line (“¡Juntos, podemos marcar la…”) | `#274e13`, Lato 700               |
| Some body text, including the objectives list | `#212529`, Roboto                 |
| Other body text                               | `rgba(33, 33, 33, 1)` / `#212121` |
| Text on the green regions                     | `rgba(255, 255, 255, 1)`          |

The newsletter page uses the same site theme fill, `rgba(0, 104, 82, 1)`. `#3f8e44` does not appear in the fetched homepage or newsletter HTML.

`#2867b2` appears only on the Google Sites LinkedIn social-link icon. It is not recorded as a chapter brand color.

### isc2.org homepage cards

These are background colors in the live homepage JSON, with the heading stored next to them. They are not the PDF certification table.

| Heading                                           | Background | Foreground in the JSON |
| ------------------------------------------------- | ---------- | ---------------------- |
| Start your career with Certified in Cybersecurity | `#9AC23C`  | `#000`                 |
| Cybersecurity Leadership                          | `#468145`  | `#FFF`                 |
| Security Operations                               | `#EF6B2A`  | `#FFF`                 |
| Cloud Security                                    | `#007FAD`  | `#FFF`                 |
| Governance, Risk and Compliance                   | `#5466AE`  | `#FFF`                 |
| Software Security                                 | `#EEBE36`  | `#FFF`                 |
| Security Architecture                             | `#02987A`  | `#FFF`                 |
| Security Engineering                              | `#98A726`  | `#FFF`                 |
| Security Management                               | `#14652B`  | `#FFF`                 |

`#9AC23C` and `#5466AE` match the PDF. The other seven do not match a PDF hex recorded above. `#468145` is not `#3f8e44`. `#EEBE36` is not `#ECC623`. `#EF6B2A` is not `#F07133`. `#007FAD` is not `#0099d7`.

These nine values are the shipped `certification.color` group ([ADR 0005](docs/adr/0005-certification-color-set-and-foreground-pairing.md)). `CertificationHeader` paints its band with one of them and pairs the foreground by contrast: black on CC, SSCP, CSSLP, ISSAP and ISSEP, and white on CISSP, CCSP, CGRC and ISSMP. SSCP, ISSAP and ISSEP flip off the foreground recorded above because white on those three fails AA for normal text.

## Conflicts

These are not all resolved here. The Review column records open issues or decisions.

| Topic                           | Values in the sources                                                                                    | Review                                                                                                                                                                                                                    |
| ------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary green                   | PDF `#3f8e44`. Chapter theme `#006852`. Chapter text `#274e13`. Live site cards `#468145` and `#14652B`. | [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94)                                                                                                                                                |
| Type family                     | PDF: Open Sans, Arial when Open Sans is unavailable. Chapter site: Lato, with Roboto on some body text.  | Open Sans with Arial fallback ([#103](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/103))                                                                                                              |
| Certification and domain colors | PDF certification hexes versus the live isc2.org card hexes above.                                       | [#96](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/96) decided the nine live card hexes ship as `certification.color.*` ([ADR 0005](docs/adr/0005-certification-color-set-and-foreground-pairing.md)) |
| Product dark theme              | PDF specifies logo and text surfaces, including Rich Black. It does not specify a product dark theme.    | Deferred to post-0.1 ([#95](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/95))                                                                                                                         |
| Sign-off                        | This audit is not an approval.                                                                           | [#93](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/93)                                                                                                                                                |

## Type

PDF brand type is Open Sans Regular and Open Sans Bold. Guidance in the PDF: few sizes and weights, bold or italic for emphasis, classic bullets, title case for heads, subheads, and calls to action. Arial Bold and Arial Regular are the system substitute when the brand font is unavailable.

The chapter site does not use that stack. The package uses Open Sans with Arial fallback, recorded in [#103](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/103); Lato and Roboto stay observed values, not adopted tokens.

No numeric type scale (size, line-height, or tracking) is printed in the PDF extract. Chapter CSS uses at least `19pt` and `12pt` in the sampled rules. Those are observations, not a scale.

## Surfaces, radius, density

PDF light and dark surfaces that are actually named:

- White, ISC2 Gray, ISC2 Green, and ISC2 Rich Black are the approved logo backgrounds.
- Body copy prefers white and black. Other combinations are for headlines and subheads when they meet the WCAG size rule.
- The PDF describes a B2B look that is mostly green and a B2C look that is mostly white with bright colors. Those are sample executions, not a product theme switch.

No border radius, spacing scale, or component density number is printed in the Brand Guidelines extract. The only spacing numbers found are the logo clear space (1/2 wordmark height) and the logo minimum sizes. A radius token is not chosen here.

## WCAG notes from the guidelines

The PDF page “Web color accessibility” says the illustrated pairs target WCAG 2.1 AA. White and black are preferred for body copy. One illustrated combination is marked for large text only (at least 18pt, or 14pt bold). The text extract does not say which rectangle has the asterisk, so that mark is not assigned to a hex here.

Ratios below were calculated from the sourced hex values. The PDF does not print these numbers.

| Pair                   | Ratio   | Against WCAG 2.1 AA |
| ---------------------- | ------- | ------------------- |
| `#ffffff` on `#3f8e44` | 4.07:1  | Large text only     |
| `#000000` on `#3f8e44` | 5.16:1  | Body text           |
| `#ffffff` on `#000000` | 21:1    | Body text           |
| `#000000` on `#EBEBEB` | 17.62:1 | Body text           |
| `#ffffff` on `#EBEBEB` | 1.19:1  | Fails               |
| `#000000` on `#9AC23C` | 10.16:1 | Body text           |
| `#ffffff` on `#9AC23C` | 2.07:1  | Fails               |
| `#000000` on `#ECC623` | 12.67:1 | Body text           |
| `#ffffff` on `#ECC623` | 1.66:1  | Fails               |
| `#ffffff` on `#5466AE` | 5.40:1  | Body text           |
| `#ffffff` on `#006852` | 6.77:1  | Body text           |
| `#000000` on `#006852` | 3.10:1  | Large text only     |

Later token work must check the pair that is actually chosen. White on PDF green is not body-text AA.

## Proposed shadcn preset

This is a proposal, not a change to `packages/ui/components.json`.

| Setting        | Proposal                                                                               | Current seed file                                             |
| -------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `style`        | `new-york`                                                                             | `base-nova` (CLI default from the seed, not a brand decision) |
| `baseColor`    | `neutral`                                                                              | `neutral`                                                     |
| `cssVariables` | `true`                                                                                 | `true`                                                        |
| `primary`      | Unset until [#94](https://github.com/ISC2-Chapter-Spain/astro-design-system/issues/94) | No color values in CSS                                        |

Do not invent semantic names outside the shadcn set (`background`, `foreground`, `primary`, `primary-foreground`, and the rest of that list). `color.text.primary`, `color.action.*`, and similar names are out of scope.

## UI inventory

Each pattern is classified once. None of these components exist in the package yet. A page may use a template; that is containment, not a second classification of the same pattern.

Chapter surfaces covered: homepage header, mission and objectives, events or insights, contact, certification interest, and the public newsletter reading pages. `/ds` demos cover the catalog, a marketing home, the newsletter preview, contact, the quiz, LinkedIn posts, and a PDF sample. Email, LinkedIn, and PDF are separate channels from the website atoms.

### Particles

Layout helpers only. No brand color of their own.

| Pattern        | Role                               |
| -------------- | ---------------------------------- |
| Stack          | Vertical or horizontal composition |
| Spacer         | Fixed gap                          |
| VisuallyHidden | Accessible name that is not shown  |
| Skeleton       | Loading placeholder                |

### Atoms

| Pattern        | Role                                    |
| -------------- | --------------------------------------- |
| Button         | Web action                              |
| Link           | Text or inline navigation               |
| Badge          | Short status label                      |
| Input          | Single-line text control                |
| Label          | Control name                            |
| Image          | Plain image                             |
| Separator      | Visual break                            |
| Card           | Surface container                       |
| DropdownMenu   | Action menu                             |
| NavigationMenu | Site navigation items                   |
| Tabs           | In-page section switch                  |
| Sheet          | Overlay panel                           |
| RadioGroup     | One choice in a radio set               |
| Checkbox       | Boolean control                         |
| Textarea       | Multi-line text control                 |
| Select         | Closed list of options                  |
| EmailButton    | Email-client action. Not the web Button |

### Molecules

| Pattern       | Role                                |
| ------------- | ----------------------------------- |
| ButtonGroup   | Related web actions                 |
| SearchField   | Label, input, and submit            |
| ContentCard   | Title, text, and link               |
| InsightCard   | Image, date, and title card         |
| NavDropdown   | Navigation item with a menu         |
| PromoBar      | Promotional card with image and CTA |
| InputField    | Label plus input, with error text   |
| RadioField    | Label plus radio group              |
| CheckboxField | Label plus checkbox                 |
| TextareaField | Label plus textarea                 |
| SelectField   | Label plus select                   |
| QuizStep      | One step of the certification quiz  |
| EmailPostCard | One story in a newsletter           |
| EmailNewsList | List of newsletter stories          |
| EmailShareRow | Share or social row inside an email |

### Organisms

| Pattern                   | Role                                |
| ------------------------- | ----------------------------------- |
| SiteHeader                | Chapter site header                 |
| SiteFooter                | Chapter site footer                 |
| HomeBanner                | Homepage introduction               |
| MissionSection            | Mission and objectives copy         |
| InsightsSection           | Insight card grid                   |
| ContactForm               | Contact fields and submit           |
| CertificationInterestQuiz | Multi-step certification quiz       |
| CertificationHeader       | Certification band in its own color |
| EmailBrandedHeader        | Newsletter masthead                 |
| EmailBrandedFooter        | Email footer                        |
| LinkedInPostSingleImage   | One LinkedIn image post             |
| LinkedInPostCarouselSlide | One slide of a LinkedIn carousel    |
| PdfCover                  | PDF cover                           |
| PdfContentSection         | PDF body section                    |

### Templates

| Pattern              | Role                         |
| -------------------- | ---------------------------- |
| MarketingPageShell   | Chapter marketing page frame |
| DocsCatalogShell     | `/ds` catalog frame          |
| EmailNewsletterShell | Email document frame         |
| LinkedInPostShell    | LinkedIn post frame          |
| PdfDocumentShell     | PDF document frame           |

### Pages

`/ds` demos only. Product microcopy for these surfaces is Spanish and English. This inventory is English.

| Pattern                 | Role                                                 |
| ----------------------- | ---------------------------------------------------- |
| Home demo               | Chapter homepage demo                                |
| Docs catalog index      | Catalog entry                                        |
| Newsletter web preview  | Read a newsletter in the browser. Not the email send |
| Contact page demo       | Contact page                                         |
| Certification quiz demo | Quiz page                                            |
| LinkedIn post gallery   | Gallery of LinkedIn posts                            |
| Pdf sample document     | Sample PDF page                                      |

Newsletter sending, LinkedIn publishing, and a print-vendor PDF pipeline are out of scope. They are not extra components in this inventory.
