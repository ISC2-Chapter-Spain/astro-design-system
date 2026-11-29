import type { Meta, StoryObj } from "@storybook/react-vite";

function SeedStatus() {
  return (
    <section className="max-w-prose font-sans">
      <p className="text-sm">@isc2-chapter-spain/ui</p>
      <h1 className="text-2xl">Early / Brand audit</h1>
      <p className="mt-4">
        Stack, Spacer, Divider, VisuallyHidden, and Skeleton are the only
        particles. Button, Link, Badge, Separator, Input, Label, Card,
        DropdownMenu, NavigationMenu, RadioGroup, Select, Sheet, Tabs, Textarea,
        and Checkbox are the only atoms. ButtonGroup, CheckboxField,
        ContentCard, InputField, NavDropdown, PromoBar, QuizStep, RadioField,
        SearchField, SelectField, and TextareaField are the only molecules.
        SiteHeader, SiteFooter, HeroBanner, MissionSection,
        InsightsOrEventsSection, ContactForm, and CertificationInterestQuiz are
        the only organisms. DocsCatalogShell, EmailNewsletterShell,
        LinkedInPostShell, MarketingPageShell, and PdfDocumentShell are the only
        templates, and templates have no automated tests by design. HomeDemo is
        the home page demo. Storybook is reading package source.
      </p>
    </section>
  );
}

const meta = {
  title: "Status/Seed",
  component: SeedStatus,
} satisfies Meta<typeof SeedStatus>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
