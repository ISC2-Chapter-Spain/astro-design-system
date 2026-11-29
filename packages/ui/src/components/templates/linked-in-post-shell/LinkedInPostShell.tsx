import {
  type LinkedInPostShellProps,
  linkedInPostShellVariants,
} from "./types";

/**
 * Frames a LinkedIn post as a square canvas and a provisional inset.
 * The caller supplies the media and the inset. The shell does not publish the post.
 */
export function LinkedInPostShell({
  id,
  media,
  safe,
  className,
}: LinkedInPostShellProps) {
  return (
    <div
      id={id}
      data-slot="linked-in-post-shell"
      className={linkedInPostShellVariants({ className })}
    >
      {media != null ? (
        <div
          data-slot="linked-in-post-shell-media"
          className="absolute inset-0"
        >
          {media}
        </div>
      ) : null}
      <div
        data-slot="linked-in-post-shell-safe"
        className="relative flex h-full w-full flex-col p-6"
      >
        {safe}
      </div>
    </div>
  );
}
