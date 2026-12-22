import { createElement } from "react";
import { Badge } from "../../atoms/badge";
import { Image } from "../../atoms/image";
import { Link } from "../../atoms/link";
import {
  type EventCardHeadingLevel,
  type EventCardProps,
  eventCardBadgeWrapClass,
  eventCardDetailClass,
  eventCardDetailLabelClass,
  eventCardDetailsClass,
  eventCardDetailValueClass,
  eventCardTitleAreaClass,
  eventCardTitleClass,
  eventCardVariants,
} from "./types";

/**
 * Shows one event as a whole-card link with a positioned image, a badge,
 * a clamped title, and labelled detail rows. Every string comes from the caller.
 */
export function EventCard({
  href,
  title,
  imageSrc,
  imageAlt,
  badgeLabel,
  badgeVariant = "brand-dark",
  details,
  external = false,
  headingLevel,
  className,
}: EventCardProps) {
  const titleTag = headingLevel
    ? (`h${headingLevel}` as `h${EventCardHeadingLevel}`)
    : "div";

  return (
    <Link
      href={href}
      underline={false}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-slot="event-card"
      className={eventCardVariants({ className })}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={272}
        height={272}
        data-slot="event-card-image"
        className="absolute top-5 left-1/2 h-68 w-68 max-w-none! -translate-x-1/2 aspect-square object-cover sm:top-9 md:top-5"
      />
      <div data-slot="event-card-badge" className={eventCardBadgeWrapClass}>
        <Badge variant={badgeVariant} className="max-w-full">
          <span
            data-slot="event-card-badge-label"
            className="text-center whitespace-normal"
          >
            {badgeLabel}
          </span>
        </Badge>
      </div>
      <div data-slot="event-card-body" className="flex min-w-0 flex-1 flex-col">
        <div
          data-slot="event-card-title-area"
          className={eventCardTitleAreaClass}
        >
          {createElement(
            titleTag,
            {
              "data-slot": "event-card-title",
              className: eventCardTitleClass,
            },
            title,
          )}
        </div>
        <dl data-slot="event-card-details" className={eventCardDetailsClass}>
          {details.map((detail, index) => (
            <div
              key={`${detail.label}-${index}`}
              data-slot="event-card-detail"
              className={eventCardDetailClass}
            >
              <dt
                data-slot="event-card-detail-label"
                className={eventCardDetailLabelClass}
              >
                {detail.label}
              </dt>
              <dd
                data-slot="event-card-detail-value"
                className={eventCardDetailValueClass}
              >
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Link>
  );
}
