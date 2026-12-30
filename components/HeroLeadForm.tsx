"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { LEAD_FORM_OPTIONS, SITE_CONFIG, formatINR } from "@/data/site";
import { captureUtmAttribution, type UtmAttribution } from "@/lib/utm";
import { trackEvent } from "@/lib/analytics";
import { indianMobileRegex, normalizeIndianMobile } from "@/lib/validation";
import { MathChallenge } from "./MathChallenge";

interface HeroFormState {
  name: string;
  mobile: string;
  interestedLocation: string;
  consent: boolean;
  website: string;
}

const INITIAL_HERO_FORM: HeroFormState = {
  name: "",
  mobile: "",
  interestedLocation: "Adhelai",
  consent: false,
  website: "",
};

export function HeroLeadForm() {
  const [form, setForm] = useState<HeroFormState>(INITIAL_HERO_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedRef, setSubmittedRef] = useState("");
  const [attribution, setAttribution] = useState<UtmAttribution | null>(null);
  const [challengeQuestion, setChallengeQuestion] = useState("");
  const [challengeToken, setChallengeToken] = useState("");
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [isLoadingChallenge, setIsLoadingChallenge] = useState(true);
  const hasTrackedStart = useRef(false);

  const basicPrice =
    SITE_CONFIG.offer.startingSizeSqYd * SITE_CONFIG.offer.ratePerSqYdINR;

  const loadChallenge = useCallback(async () => {
    setIsLoadingChallenge(true);
    setChallengeAnswer("");
    try {
      const res = await fetch("/api/challenge", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load code");
      const data = (await res.json()) as { question: string; token: string };
      setChallengeQuestion(data.question);
      setChallengeToken(data.token);
    } catch {
      setChallengeQuestion("");
      setChallengeToken("");
    } finally {
      setIsLoadingChallenge(false);
    }
  }, []);

  useEffect(() => {
    setAttribution(captureUtmAttribution());
    void loadChallenge();
  }, [loadChallenge]);

  const markStarted = () => {
    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackEvent("lead_form_start", { source: "hero_form" });
    }
  };

  const updateField = <K extends keyof HeroFormState>(
    key: K,
    value: HeroFormState[K]
  ) => {
    markStarted();
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError("");
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = "Enter your full name.";
    }
    const normalized = normalizeIndianMobile(form.mobile);
    if (!indianMobileRegex.test(normalized)) {
      errors.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.consent) {
      errors.consent = "Please agree to be contacted about this enquiry.";
    }
    if (!challengeAnswer.trim()) {
      errors.challengeAnswer = "Please solve the verification code.";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      trackEvent("lead_form_error", {
        source: "hero_form",
        reason: "client_validation",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    trackEvent("lead_form_submit", {
      source: "hero_form",
      interested_location: form.interestedLocation,
    });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          mobile: normalizeIndianMobile(form.mobile),
          sameNumberOnWhatsApp: true,
          interestedLocation: form.interestedLocation,
          consent: form.consent,
          consentTextVersion: "v1-2026-12",
          utmSource: attribution?.utmSource ?? "",
          utmMedium: attribution?.utmMedium ?? "",
          utmCampaign: attribution?.utmCampaign ?? "",
          utmContent: attribution?.utmContent ?? "",
          utmTerm: attribution?.utmTerm ?? "",
          landingPage: attribution?.landingPage ?? "",
          referrer: attribution?.referrer ?? "",
          challengeToken,
          challengeAnswer: challengeAnswer.trim(),
          website: form.website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitError(
          data?.error ||
            "Could not save your enquiry right now. Please try again."
        );
        trackEvent("lead_form_error", {
          source: "hero_form",
          reason: "server_error",
        });
        void loadChallenge();
        return;
      }

      setIsSuccess(true);
      setSubmittedRef(data.id ?? "");
      void loadChallenge();
      trackEvent("lead_form_success", {
        source: "hero_form",
        interested_location: form.interestedLocation,
      });
    } catch {
      setSubmitError("Network error. Please check your connection and retry.");
      trackEvent("lead_form_error", {
        source: "hero_form",
        reason: "network_error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="border-t-2 border-sand bg-cream text-charcoal shadow-2xl">
      {/* Compact offer strip atop hero form */}
      <div className="grid grid-cols-2 divide-x divide-stone-border border-b border-stone-border bg-cream-dark/70 px-4 py-3 sm:px-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            Starting Size
          </p>
          <p className="mt-0.5 font-serif text-lg text-charcoal sm:text-xl">
            {SITE_CONFIG.offer.startingSizeSqYd} sq. yd.
          </p>
        </div>
        <div className="pl-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            Indicative Rate
          </p>
          <p className="mt-0.5 font-serif text-lg text-charcoal sm:text-xl">
            {formatINR(SITE_CONFIG.offer.ratePerSqYdINR)}
            <span className="font-sans text-[11px] font-normal text-muted">
              {" "}
              /sq. yd.
            </span>
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {isSuccess ? (
          <div className="py-5 text-left" role="status" aria-live="polite">
            <CheckCircle2 className="h-9 w-9 text-forest" aria-hidden="true" />
            <h2 className="mt-3 font-serif text-2xl text-charcoal">
              Enquiry received
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Thank you. Our team will share the plot location, layout and
              current pricing for{" "}
              <strong className="text-charcoal">
                {form.interestedLocation}
              </strong>
              .
            </p>
            {submittedRef && (
              <p className="mt-3 text-xs text-muted">
                Ref:{" "}
                <span className="font-mono text-charcoal">
                  {submittedRef.slice(0, 8)}
                </span>
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_HERO_FORM);
                setIsSuccess(false);
                setSubmittedRef("");
                hasTrackedStart.current = false;
                void loadChallenge();
              }}
              className="mt-5 inline-flex h-10 items-center border border-stone-border px-4 text-xs font-semibold text-charcoal hover:bg-cream-dark"
            >
              Submit another enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <div>
              <h2 className="font-serif text-2xl font-normal text-charcoal">
                Get plot details
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Basic calc: {formatINR(basicPrice)} before taxes &amp; charges.
                Confirm availability in writing.
              </p>
            </div>

            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="hero-website">Website</label>
              <input
                id="hero-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => updateField("website", e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="hero-lead-name"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal"
              >
                Full Name <span className="text-red-700">*</span>
              </label>
              <input
                id="hero-lead-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={
                  fieldErrors.name ? "hero-lead-name-error" : undefined
                }
                className={`mt-1.5 h-11 w-full border bg-white px-3 text-sm text-charcoal placeholder:text-muted/70 ${
                  fieldErrors.name
                    ? "border-red-700"
                    : "border-stone-border focus:border-forest"
                }`}
              />
              {fieldErrors.name && (
                <p
                  id="hero-lead-name-error"
                  role="alert"
                  className="mt-1 text-[11px] text-red-700"
                >
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="hero-lead-mobile"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal"
              >
                Mobile Number <span className="text-red-700">*</span>
              </label>
              <div className="mt-1.5 flex">
                <span className="inline-flex h-11 items-center border border-r-0 border-stone-border bg-cream-dark px-2.5 text-xs font-medium text-muted">
                  +91
                </span>
                <input
                  id="hero-lead-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  required
                  autoComplete="tel-national"
                  placeholder="9876543210"
                  value={form.mobile}
                  onChange={(e) => updateField("mobile", e.target.value)}
                  aria-invalid={Boolean(fieldErrors.mobile)}
                  aria-describedby={
                    fieldErrors.mobile ? "hero-lead-mobile-error" : undefined
                  }
                  className={`h-11 w-full border bg-white px-3 text-sm text-charcoal placeholder:text-muted/70 ${
                    fieldErrors.mobile
                      ? "border-red-700"
                      : "border-stone-border focus:border-forest"
                  }`}
                />
              </div>
              {fieldErrors.mobile && (
                <p
                  id="hero-lead-mobile-error"
                  role="alert"
                  className="mt-1 text-[11px] text-red-700"
                >
                  {fieldErrors.mobile}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="hero-lead-location"
                className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal"
              >
                Preferred Location
              </label>
              <select
                id="hero-lead-location"
                name="interestedLocation"
                value={form.interestedLocation}
                onChange={(e) =>
                  updateField("interestedLocation", e.target.value)
                }
                className="mt-1.5 h-11 w-full border border-stone-border bg-white px-3 text-sm text-charcoal focus:border-forest"
              >
                {LEAD_FORM_OPTIONS.locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <MathChallenge
              idPrefix="hero"
              question={challengeQuestion}
              answer={challengeAnswer}
              isLoading={isLoadingChallenge}
              error={fieldErrors.challengeAnswer}
              compact
              onAnswerChange={(val) => {
                markStarted();
                setChallengeAnswer(val);
                if (fieldErrors.challengeAnswer) {
                  setFieldErrors((prev) => {
                    const next = { ...prev };
                    delete next.challengeAnswer;
                    return next;
                  });
                }
              }}
              onRefresh={() => {
                if (fieldErrors.challengeAnswer) {
                  setFieldErrors((prev) => {
                    const next = { ...prev };
                    delete next.challengeAnswer;
                    return next;
                  });
                }
                void loadChallenge();
              }}
            />

            <div className="pt-1">
              <div className="flex items-start gap-2">
                <input
                  id="hero-lead-consent"
                  name="consent"
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => updateField("consent", e.target.checked)}
                  aria-invalid={Boolean(fieldErrors.consent)}
                  aria-describedby={
                    fieldErrors.consent ? "hero-lead-consent-error" : undefined
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
                />
                <label
                  htmlFor="hero-lead-consent"
                  className="text-[11px] leading-snug text-muted"
                >
                  I agree to be contacted regarding this enquiry. See{" "}
                  <Link
                    href={SITE_CONFIG.privacyPolicyHref}
                    className="text-charcoal underline underline-offset-2 hover:text-forest"
                  >
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>
              {fieldErrors.consent && (
                <p
                  id="hero-lead-consent-error"
                  role="alert"
                  className="mt-1 text-[11px] text-red-700"
                >
                  {fieldErrors.consent}
                </p>
              )}
            </div>

            {submitError && (
              <div
                role="alert"
                className="flex items-start gap-2 border border-red-200 bg-red-50 p-2.5 text-[11px] text-red-800"
              >
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{submitError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-12 w-full items-center justify-center gap-2 bg-forest px-5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Get Plot Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
