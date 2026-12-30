"use client";

import { RefreshCw } from "lucide-react";

interface MathChallengeProps {
  idPrefix: string;
  question: string;
  answer: string;
  isLoading: boolean;
  error?: string;
  compact?: boolean;
  onAnswerChange: (value: string) => void;
  onRefresh: () => void;
}

export function MathChallenge({
  idPrefix,
  question,
  answer,
  isLoading,
  error,
  compact = false,
  onAnswerChange,
  onRefresh,
}: MathChallengeProps) {
  const inputId = `${idPrefix}-challenge-answer`;
  const errorId = `${idPrefix}-challenge-error`;

  return (
    <div>
      <label
        htmlFor={inputId}
        className={`block font-semibold uppercase tracking-[0.12em] text-charcoal ${
          compact ? "text-[11px]" : "text-xs"
        }`}
      >
        Verification Code <span className="text-red-700">*</span>
      </label>

      <div className="mt-1.5 flex items-center gap-2">
        <div
          className={`inline-flex shrink-0 items-center justify-center border border-stone-border bg-cream-dark font-mono font-semibold text-charcoal select-none ${
            compact ? "h-11 min-w-[88px] px-3 text-sm" : "h-12 min-w-[100px] px-3.5 text-base"
          }`}
          aria-live="polite"
        >
          {isLoading ? "…" : `${question} =`}
        </div>

        <input
          id={inputId}
          name="challengeAnswer"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          required
          autoComplete="off"
          placeholder="Answer"
          value={answer}
          onChange={(e) => onAnswerChange(e.target.value.replace(/\D/g, ""))}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`w-full border bg-white px-3 text-sm text-charcoal placeholder:text-muted/70 ${
            compact ? "h-11" : "h-12"
          } ${
            error
              ? "border-red-700"
              : "border-stone-border focus:border-forest"
          }`}
        />

        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          aria-label="Get a new verification code"
          title="Refresh code"
          className={`inline-flex shrink-0 items-center justify-center border border-stone-border bg-white text-charcoal transition-colors hover:border-forest hover:text-forest disabled:opacity-50 ${
            compact ? "h-11 w-11" : "h-12 w-12"
          }`}
        >
          <RefreshCw
            className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className={`mt-1 text-red-700 ${compact ? "text-[11px]" : "text-xs"}`}
        >
          {error}
        </p>
      )}
    </div>
  );
}
