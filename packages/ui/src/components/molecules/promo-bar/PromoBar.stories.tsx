import type { Meta, StoryObj } from "@storybook/react-vite";
import promoPhotoUrl from "../../../assets/promo/cyber-leadership-linkedin-call-out.jpg?url";
import { PromoBar } from "./PromoBar";

/**
 * PromoBar is a full-width promotional card: image, bottom-up scrim, heading,
 * description and a white CTA pill. The heading text is the only link and its
 * overlay covers the whole card, so the accessible name is the visible title
 * while the card stays clickable everywhere. Every string and the image source
 * come from the caller; the page owns the surrounding grid.
 */
const meta = {
  title: "molecules/PromoBar",
  component: PromoBar,
  tags: ["autodocs"],
  args: {
    href: "/training/enterprise-solutions",
    title: "Strengthen Your Cybersecurity Team",
    description:
      "Unlock your team's potential by partnering with ISC2 for your team's certification training and ongoing professional development.",
    ctaLabel: "Learn More",
    imageSrc: promoPhotoUrl,
    imageAlt: "",
  },
  argTypes: {
    href: {
      control: "text",
      description: "Destination of the title link that stretches over the card",
    },
    title: {
      control: "text",
      description: "Card heading; its text is the accessible name of the link",
    },
    description: {
      control: "text",
      description: "Supporting copy below the heading",
    },
    ctaLabel: {
      control: "text",
      description: "Text of the presentational CTA pill",
    },
    imageSrc: {
      control: "text",
      description: "Background image source; the page supplies the asset",
    },
    imageAlt: {
      control: "text",
      description: "Alternative text; empty marks the image decorative",
    },
    id: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    controls: {
      include: [
        "href",
        "title",
        "description",
        "ctaLabel",
        "imageSrc",
        "imageAlt",
      ],
    },
  },
} satisfies Meta<typeof PromoBar>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Default promotional card with the committed chapter Cyber Leadership call-out photo. */
export const Default: Story = {
  args: {
    id: "training-promo",
  },
};

/** Spanish copy and a longer label; every string comes from the caller. */
export const Spanish: Story = {
  args: {
    id: "formacion-promo",
    href: "/formacion/soluciones-empresariales",
    title: "Fortalece a tu equipo de ciberseguridad",
    description:
      "Desbloquea el potencial de tu equipo colaborando con ISC2 para la formación en certificaciones y el desarrollo profesional continuo.",
    ctaLabel: "Más información",
  },
};

/** Long heading and description clamp to three and eight lines. */
export const LongContent: Story = {
  args: {
    id: "long-promo",
    title:
      "Strengthen Your Cybersecurity Team With a Comprehensive Certification Training Plan for Every Stage of Their Career",
    description:
      "Unlock your team's potential by partnering with ISC2 for certification training, continuing education and ongoing professional development across your organisation. Build practical skills with flexible learning paths, expert-led sessions and resources that keep pace with the threats your team faces every day.",
  },
};

/** An empty alt marks the image decorative; it has no accessible name. */
export const EmptyAlt: Story = {
  args: {
    id: "decorative-promo",
    imageAlt: "",
  },
};

/** Narrow viewport gallery: a square card with the text on the bottom. */
export const Mobile: Story = {
  globals: { viewport: { value: "mobile1" } },
};

/** Medium viewport gallery: a centred row whose height follows the content. */
export const Medium: Story = {
  globals: { viewport: { value: "tablet" } },
};
