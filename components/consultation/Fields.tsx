"use client";

import type { ReactNode } from "react";
import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Form primitives.
 *
 * Rules applied throughout, per the accessibility guidelines:
 *  - labels are always visible; placeholders are never used as labels
 *  - errors sit next to their field, not collected at the top
 *  - every error is wired via aria-describedby and announced with role="alert"
 *  - every target clears 44px
 */

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-2 text-xs text-danger">
      {children}
    </p>
  );
}

interface BaseProps {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

export function TextInput({
  label,
  error,
  hint,
  required,
  value,
  onChange,
  type = "text",
  inputMode,
  autoComplete,
  placeholder,
}: BaseProps & {
  value: string;
  onChange: (v: string) => void;
  type?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
  autoComplete?: string;
  placeholder?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div>
      <label htmlFor={id} className="block font-body text-sm text-ink">
        {label}
        {!required && <span className="ml-2 text-xs text-ink-muted">Optional</span>}
      </label>

      {hint && (
        <p id={hintId} className="mt-1 text-xs text-ink-muted">
          {hint}
        </p>
      )}

      <input
        id={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(error && errorId, hint && hintId) || undefined}
        className={cn(
          "mt-2 min-h-12 w-full rounded-xs border bg-bg px-4 py-3 font-body text-base text-ink",
          "transition-colors duration-200 placeholder:text-ink-muted/60",
          error ? "border-danger" : "border-line-strong hover:border-ink/60",
        )}
      />

      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </div>
  );
}

export function TextArea({
  label,
  error,
  required,
  value,
  onChange,
  placeholder,
}: BaseProps & {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="block font-body text-sm text-ink">
        {label}
        {!required && <span className="ml-2 text-xs text-ink-muted">Optional</span>}
      </label>

      <textarea
        id={id}
        rows={4}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "mt-2 w-full resize-y rounded-xs border bg-bg px-4 py-3 font-body text-base text-ink",
          "transition-colors duration-200 placeholder:text-ink-muted/60",
          error ? "border-danger" : "border-line-strong hover:border-ink/60",
        )}
      />

      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </div>
  );
}

/**
 * Radio group rendered as selectable cards.
 *
 * A native `<select>` on mobile hides the options behind a tap; cards show the
 * full choice set at once, which matters when the options are themselves part
 * of explaining what the studio does.
 */
export function RadioCardGroup({
  label,
  error,
  required,
  options,
  value,
  onChange,
  columns = 1,
}: BaseProps & {
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  columns?: 1 | 2;
}) {
  const name = useId();
  const errorId = `${name}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="font-body text-sm text-ink">
        {label}
        {!required && <span className="ml-2 text-xs text-ink-muted">Optional</span>}
      </legend>

      <div
        className={cn(
          "mt-3 grid gap-2",
          columns === 2 ? "sm:grid-cols-2" : "grid-cols-1",
        )}
      >
        {options.map((option) => {
          const checked = value === option;
          return (
            <label
              key={option}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-xs border px-4 py-3",
                "font-body text-sm transition-colors duration-200",
                "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                checked
                  ? "border-cta-bg bg-cta-bg text-cta-ink"
                  : "border-line-strong bg-bg text-ink hover:border-ink/60",
              )}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={checked}
                onChange={() => onChange(option)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-full border",
                  checked ? "border-cta-ink" : "border-ink/40",
                )}
              >
                {checked && <span className="size-1.5 rounded-full bg-bg" />}
              </span>
              {option}
            </label>
          );
        })}
      </div>

      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </fieldset>
  );
}

/**
 * The same card group, but each option carries a line of explanation.
 *
 * The estimator asks visitors to choose a scope and a finish level — terms
 * they have no reason to already know. Without the supporting line they are
 * guessing, and a guessed input produces an estimate that misleads them.
 */
export interface CardOption {
  value: string;
  label: string;
  detail?: string;
}

export function OptionCardGroup({
  label,
  error,
  required,
  options,
  value,
  onChange,
  columns = 1,
}: BaseProps & {
  options: readonly CardOption[];
  value: string;
  onChange: (v: string) => void;
  columns?: 1 | 2 | 3;
}) {
  const name = useId();
  const errorId = `${name}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="font-body text-sm text-ink">
        {label}
        {!required && <span className="ml-2 text-xs text-ink-muted">Optional</span>}
      </legend>

      <div
        className={cn(
          "mt-3 grid gap-2",
          columns === 3 && "sm:grid-cols-3",
          columns === 2 && "sm:grid-cols-2",
          columns === 1 && "grid-cols-1",
        )}
      >
        {options.map((option) => {
          const checked = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "flex min-h-12 cursor-pointer flex-col justify-center gap-1 rounded-xs border px-4 py-3",
                "font-body text-sm transition-colors duration-200",
                "has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                checked
                  ? "border-cta-bg bg-cta-bg text-cta-ink"
                  : "border-line-strong bg-bg text-ink hover:border-ink/60",
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              <span className="font-medium">{option.label}</span>
              {option.detail && (
                <span
                  className={cn(
                    "text-xs leading-snug",
                    checked ? "text-cta-ink/75" : "text-ink-muted",
                  )}
                >
                  {option.detail}
                </span>
              )}
            </label>
          );
        })}
      </div>

      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </fieldset>
  );
}

export function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="flex min-h-11 cursor-pointer items-center gap-3 font-body text-sm text-ink"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4.5 accent-teal"
      />
      {label}
    </label>
  );
}
