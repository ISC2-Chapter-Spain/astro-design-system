import { Image } from "../../atoms/image";
import { Link } from "../../atoms/link";
import { type InsightCardProps, insightCardVariants } from "./types";

/**
 * Shows one insight as a whole-card link with an image, a date, and a title.
 * The accessible name comes from the card content: the date, the optional
 * category, and the title in DOM order. The thumbnail is hidden from the name
 * and its alt stays on the image. The title, the date, the ISO value, the
 * category, and the image come from the caller.
 */
export function InsightCard({
  href,
  title,
  imageSrc,
  imageAlt,
  date,
  dateTime,
  category,
  separator = false,
  className,
}: InsightCardProps) {
  return (
    <Link
      href={href}
      underline={false}
      data-slot="insight-card"
      className={insightCardVariants({ separator, className })}
    >
      <div
        aria-hidden="true"
        className="relative mb-0 aspect-square w-20 shrink-0 overflow-hidden md:mb-4 md:w-auto"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          data-slot="insight-card-image"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="mb-0 flex items-center whitespace-nowrap text-xs font-semibold tracking-wide text-muted-foreground uppercase md:mb-1">
          <time dateTime={dateTime} data-slot="insight-card-date">
            {date}
          </time>{" "}
          {category ? (
            <>
              <span
                aria-hidden="true"
                data-slot="insight-card-bullet"
                className="mx-1 text-xl leading-none"
              >
                •
              </span>
              <span data-slot="insight-card-category">{category}</span>
            </>
          ) : null}
        </div>
        <div
          data-slot="insight-card-title"
          className="line-clamp-2 text-base leading-snug font-semibold md:text-lg"
        >
          {title}
        </div>
      </div>
    </Link>
  );
}
