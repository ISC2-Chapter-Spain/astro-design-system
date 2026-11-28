import { Link } from "../../atoms/link";
import { Separator } from "../../atoms/separator";
import { Stack } from "../../particles/stack";
import {
  type SiteFooterGroup,
  type SiteFooterProps,
  siteFooterVariants,
} from "./types";

/**
 * Shows the chapter footer: named link groups and a legal line.
 * Every label comes from the caller.
 * The footer does not send a form or open a vendor banner.
 */
export function SiteFooter({
  label,
  groups,
  legal,
  className,
}: SiteFooterProps) {
  return (
    <footer
      data-slot="site-footer"
      role="contentinfo"
      aria-label={label}
      className={siteFooterVariants({ className })}
    >
      <Stack gap={6}>
        <Stack direction="row" gap={8} className="flex-wrap">
          {groups.map((group, index) => (
            <FooterGroup key={`${group.label}-${index}`} group={group} />
          ))}
        </Stack>
        <Separator />
        <p className="text-sm text-muted-foreground">{legal}</p>
      </Stack>
    </footer>
  );
}

function FooterGroup({ group }: { group: SiteFooterGroup }) {
  return (
    <nav aria-label={group.label}>
      <Stack gap={2}>
        <p className="text-sm font-medium text-foreground">{group.label}</p>
        {group.links.map((link) => (
          <Link key={link.href} href={link.href} variant="foreground">
            {link.label}
          </Link>
        ))}
      </Stack>
    </nav>
  );
}
