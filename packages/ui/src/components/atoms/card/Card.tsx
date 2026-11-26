import {
  type CardProps,
  cardContentVariants,
  cardDescriptionVariants,
  cardFooterVariants,
  cardHeaderVariants,
  cardTitleVariants,
  cardVariants,
} from "./types";

/**
 * Groups a title, a description, body text, and actions.
 * The parts match the shadcn card. Every part is a div. The surface uses the card token.
 */
function Part({ slot, className, ...rest }: CardProps & { slot: string }) {
  return <div {...rest} data-slot={slot} className={className} />;
}

export function Card({ className, ...rest }: CardProps) {
  return <Part {...rest} slot="card" className={cardVariants({ className })} />;
}

export function CardHeader({ className, ...rest }: CardProps) {
  return (
    <Part
      {...rest}
      slot="card-header"
      className={cardHeaderVariants({ className })}
    />
  );
}

export function CardTitle({ className, ...rest }: CardProps) {
  return (
    <Part
      {...rest}
      slot="card-title"
      className={cardTitleVariants({ className })}
    />
  );
}

export function CardDescription({ className, ...rest }: CardProps) {
  return (
    <Part
      {...rest}
      slot="card-description"
      className={cardDescriptionVariants({ className })}
    />
  );
}

export function CardContent({ className, ...rest }: CardProps) {
  return (
    <Part
      {...rest}
      slot="card-content"
      className={cardContentVariants({ className })}
    />
  );
}

export function CardFooter({ className, ...rest }: CardProps) {
  return (
    <Part
      {...rest}
      slot="card-footer"
      className={cardFooterVariants({ className })}
    />
  );
}
