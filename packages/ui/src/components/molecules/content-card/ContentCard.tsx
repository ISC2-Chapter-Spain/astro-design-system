import { Badge } from "../../atoms/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../atoms/card";
import { Link } from "../../atoms/link";
import { type ContentCardProps, contentCardVariants } from "./types";

/**
 * Shows one insight or event.
 * The badge, the title, the text, and the link come from the caller.
 */
export function ContentCard({
  badge,
  badgeVariant = "secondary",
  title,
  text,
  href,
  linkLabel,
  className,
}: ContentCardProps) {
  return (
    <article
      data-slot="content-card"
      className={contentCardVariants({ className })}
    >
      <Card>
        <CardHeader>
          <Badge variant={badgeVariant}>{badge}</Badge>
          <CardTitle>
            <h2>{title}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>{text}</CardDescription>
        </CardContent>
        <CardFooter>
          <Link href={href}>{linkLabel}</Link>
        </CardFooter>
      </Card>
    </article>
  );
}
