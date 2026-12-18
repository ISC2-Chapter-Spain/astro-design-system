import { type ImageProps, imageVariants } from "./types";

/**
 * Renders a plain image: one `<img>` with no wrapper.
 * `src` and `alt` are required; an empty `alt` marks a decorative image.
 * Lazy loading and async decoding are the defaults and both are overridable.
 */
export function Image({
  src,
  alt,
  loading = "lazy",
  decoding = "async",
  className,
  ...rest
}: ImageProps) {
  return (
    <img
      {...rest}
      data-slot="image"
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={imageVariants({ className })}
    />
  );
}
