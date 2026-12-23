import { type FormEvent, useRef, useState } from "react";
import { Button } from "../../atoms/button";
import { Input } from "../../atoms/input";
import { type SiteSearchFormProps, siteSearchFormVariants } from "./types";

const inputClass = [
  "h-14!",
  "rounded-md",
  "border-1",
  "border-muted-foreground!",
  "bg-muted!",
  "pl-10!",
  "pr-10!",
  "transition-all!",
  "duration-700",
  "focus:border-2",
  "focus:border-primary!",
  "focus:rounded-full",
  "focus:ring-0",
  "focus:outline-none",
  "focus-visible:border-primary!",
  "focus-visible:ring-0!",
].join(" ");

const submitButtonClass = [
  "absolute",
  "left-3",
  "h-auto!",
  "w-auto!",
  "p-0!",
  "hover:rounded-none!",
  "text-muted-foreground!",
  "focus-visible:ring-primary!",
].join(" ");

const clearButtonClass = [
  "absolute",
  "right-3",
  "size-7!",
  "p-0!",
  "rounded-full!",
  "bg-accent!",
  "text-muted-foreground!",
  "hover:bg-accent!",
  "focus-visible:ring-primary!",
].join(" ");

function MagnifierIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="24"
      height="24"
      viewBox="0 0 100 100"
      fill="none"
      data-slot="site-search-form-submit-icon"
    >
      <circle cx="43" cy="43" r="25" stroke="currentColor" strokeWidth="8" />
      <path
        d="M61 61 82 82"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="14"
      height="14"
      viewBox="0 0 100 100"
      fill="none"
      data-slot="site-search-form-clear-icon"
    >
      <path
        d="M25 25 75 75M75 25 25 75"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Renders the header search input row: a search form with a magnifier submit
 * button inside the left edge and an optional clear button on the right.
 * The form is uncontrolled by default; pass `value` and `onChange` to control it.
 */
export function SiteSearchForm({
  value,
  defaultValue = "",
  onChange,
  placeholder = "Search ISC2...",
  submitLabel = "Search",
  clearLabel = "Clear search query",
  action,
  onSubmit,
  maxLength = 512,
  autocomplete = "both",
  className,
}: SiteSearchFormProps) {
  const [internalQuery, setInternalQuery] = useState(defaultValue);
  const formRef = useRef<HTMLFormElement>(null);
  const isControlled = value !== undefined;
  const query = isControlled ? value : internalQuery;

  function updateQuery(next: string) {
    if (!isControlled) {
      setInternalQuery(next);
    }
    onChange?.(next);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    onSubmit?.(query);
    if (!action) {
      event.preventDefault();
    }
  }

  function handleClear() {
    updateQuery("");
    formRef.current?.querySelector<HTMLInputElement>("input")?.focus();
  }

  return (
    <>
      {/* biome-ignore lint/a11y/useSemanticElements: the search form keeps role="search" as in the reference markup */}
      <form
        ref={formRef}
        role="search"
        action={action}
        noValidate
        data-slot="site-search-form"
        className={siteSearchFormVariants({ className })}
        onSubmit={handleSubmit}
      >
        <Button
          type="submit"
          variant="ghost"
          size="icon"
          aria-label={submitLabel}
          disabled={query.length === 0}
          className={submitButtonClass}
          data-slot="site-search-form-submit"
        >
          <MagnifierIcon />
        </Button>
        <Input
          type="text"
          name="q"
          value={query}
          onChange={(event) => {
            updateQuery(event.target.value);
          }}
          placeholder={placeholder}
          aria-label={placeholder}
          aria-autocomplete={autocomplete}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="search"
          maxLength={maxLength}
          className={inputClass}
          data-slot="site-search-form-input"
        />
        {query.length > 0 ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={clearLabel}
            className={clearButtonClass}
            data-slot="site-search-form-clear"
            onClick={handleClear}
          >
            <ClearIcon />
          </Button>
        ) : null}
      </form>
    </>
  );
}
