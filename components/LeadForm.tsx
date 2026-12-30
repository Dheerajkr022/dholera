"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight, MessageCircle } from "lucide-react";
import { LEAD_FORM_OPTIONS, SITE_CONFIG } from "@/data/site";
import { captureUtmAttribution, type UtmAttribution } from "@/lib/utm";
import { trackEvent } from "@/lib/analytics";
import { indianMobileRegex, normalizeIndianMobile } from "@/lib/validation";
import { SectionHeading } from "./SectionHeading";
import { MathChallenge } from "./MathChallenge";

interface FormState {
  name: string;
  mobile: string;
  sameNumberOnWhatsApp: boolean;
  interestedLocation: string;
  budget: string;
  plotSize: string;
  buyingTimeline: string;
  consent: boolean;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  name: "",
  mobile: "",
  sameNumberOnWhatsApp: true,
  interestedLocation: "Adhelai",
  budget: "",
  plotSize: "",
  buyingTimeline: "",
  consent: false, // Never pre-tick marketing / contact consent
  website: "",
};

export function LeadForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string>("");
  const [attribution, setAttribution] = useState<UtmAttribution | null>(null);
  const [challengeQuestion, setChallengeQuestion] = useState("");
  const [challengeToken, setChallengeToken] = useState("");
  const [challengeAnswer, setChallengeAnswer] = useState("");
  const [isLoadingChallenge, setIsLoadingChallenge] = useState(true);
  const hasTrackedStart = useRef(false);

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
      trackEvent("lead_form_start", { location: form.interestedLocation });
    }
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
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
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    const normalized = normalizeIndianMobile(form.mobile);
    if (!indianMobileRegex.test(normalized)) {
      errors.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!form.consent) {
      errors.consent =
        "Please confirm you agree to be contacted about this enquiry.";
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
      trackEvent("lead_form_error", { reason: "client_validation" });
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    trackEvent("lead_form_submit", {
      interested_location: form.interestedLocation,
    });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          mobile: normalizeIndianMobile(form.mobile),
          sameNumberOnWhatsApp: form.sameNumberOnWhatsApp,
          interestedLocation: form.interestedLocation,
          budget: form.budget,
          plotSize: form.plotSize,
          buyingTimeline: form.buyingTimeline,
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
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.error ||
            "We could not save your enquiry right now. Please try again."
        );
        trackEvent("lead_form_error", { reason: "server_error" });
        void loadChallenge();
        return;
      }

      // Only fire success event after server confirms lead persistence
      setIsSuccess(true);
      setSubmittedRef(data.id ?? "");
      void loadChallenge();
      trackEvent("lead_form_success", {
        interested_location: form.interestedLocation,
      });
    } catch {
      setSubmitError(
        "Network error while sending your enquiry. Your details are still in the form—please try again."
      );
      trackEvent("lead_form_error", { reason: "network_error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappHref = SITE_CONFIG.verifiedWhatsAppNumber
    ? `https://wa.me/${SITE_CONFIG.verifiedWhatsAppNumber}?text=${encodeURIComponent(
        `Hello, I enquired about Dholera plots (${form.interestedLocation}). Reference: ${submittedRef}`
      )}`
    : "";

  return (
    <section
      id="lead-form"
      className="border-b border-stone-border bg-cream-dark/70 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left editorial guidance column */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Enquiry"
              title="Get the latest plot details."
              description="Tell us what you are looking for. Our team can share the location pin, available plot sizes, current pricing and the documents you should review."
            />

            <div className="mt-10 space-y-5 border-t border-stone-border pt-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                  What happens next
                </p>
                <ol className="mt-3 space-y-3 text-sm leading-relaxed text-charcoal-soft">
                  <li className="flex gap-3">
                    <span className="font-serif text-base text-sand-dark">
                      1.
                    </span>
                    <span>
                      Your enquiry is recorded securely along with your
                      preferred locality.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-serif text-base text-sand-dark">
                      2.
                    </span>
                    <span>
                      An advisor shares the current availability, layout and
                      written cost sheet.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-serif text-base text-sand-dark">
                      3.
                    </span>
                    <span>
                      You review title, land-use and approval documents with
                      your independent lawyer before deciding.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <div className="border-t-2 border-forest bg-white p-6 sm:p-8 lg:p-10">
              {isSuccess ? (
                <div
                  className="py-6"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2
                    className="h-10 w-10 text-forest"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-serif text-3xl text-charcoal">
                    Enquiry received
                  </h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-muted">
                    Thank you. Your enquiry has been received. Our team will
                    contact you to share the requested plot details for{" "}
                    <strong className="text-charcoal">
                      {form.interestedLocation}
                    </strong>
                    .
                  </p>

                  {submittedRef && (
                    <p className="mt-4 text-xs text-muted">
                      Reference ID:{" "}
                      <span className="font-mono text-charcoal">
                        {submittedRef.slice(0, 8)}
                      </span>
                    </p>
                  )}

                  <div className="mt-7 flex flex-wrap gap-3">
                    {whatsappHref && (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent("whatsapp_click", {
                            source: "lead_form_success",
                          })
                        }
                        className="inline-flex h-11 items-center gap-2 bg-forest px-5 text-sm font-semibold text-cream hover:bg-forest-deep"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Continue on WhatsApp</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_STATE);
                        setIsSuccess(false);
                        setSubmittedRef("");
                        hasTrackedStart.current = false;
                        void loadChallenge();
                      }}
                      className="inline-flex h-11 items-center border border-stone-border px-5 text-sm font-medium text-charcoal hover:bg-cream"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot anti-spam field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => updateField("website", e.target.value)}
                    />
                  </div>

                  {/* Row 1: Required fields */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                      >
                        Full Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="lead-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={
                          fieldErrors.name ? "lead-name-error" : undefined
                        }
                        className={`mt-2 h-12 w-full border bg-cream/40 px-3.5 text-sm text-charcoal placeholder:text-muted/70 focus:bg-white ${
                          fieldErrors.name
                            ? "border-red-700"
                            : "border-stone-border focus:border-forest"
                        }`}
                      />
                      {fieldErrors.name && (
                        <p
                          id="lead-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-700"
                        >
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-mobile"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                      >
                        Mobile Number (India){" "}
                        <span className="text-red-700">*</span>
                      </label>
                      <div className="relative mt-2 flex">
                        <span className="inline-flex h-12 items-center border border-r-0 border-stone-border bg-cream px-3 text-sm text-muted">
                          +91
                        </span>
                        <input
                          id="lead-mobile"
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
                            fieldErrors.mobile ? "lead-mobile-error" : undefined
                          }
                          className={`h-12 w-full border bg-cream/40 px-3.5 text-sm text-charcoal placeholder:text-muted/70 focus:bg-white ${
                            fieldErrors.mobile
                              ? "border-red-700"
                              : "border-stone-border focus:border-forest"
                          }`}
                        />
                      </div>
                      {fieldErrors.mobile && (
                        <p
                          id="lead-mobile-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-700"
                        >
                          {fieldErrors.mobile}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* WhatsApp same-number option */}
                  <div className="flex items-center gap-2.5">
                    <input
                      id="lead-whatsapp"
                      name="sameNumberOnWhatsApp"
                      type="checkbox"
                      checked={form.sameNumberOnWhatsApp}
                      onChange={(e) =>
                        updateField("sameNumberOnWhatsApp", e.target.checked)
                      }
                      className="h-4 w-4 accent-forest"
                    />
                    <label
                      htmlFor="lead-whatsapp"
                      className="text-sm text-charcoal-soft"
                    >
                      Use the same number for WhatsApp
                    </label>
                  </div>

                  {/* Row 2: Location & Plot Size */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-location"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                      >
                        Interested Location
                      </label>
                      <select
                        id="lead-location"
                        name="interestedLocation"
                        value={form.interestedLocation}
                        onChange={(e) =>
                          updateField("interestedLocation", e.target.value)
                        }
                        className="mt-2 h-12 w-full border border-stone-border bg-cream/40 px-3.5 text-sm text-charcoal focus:border-forest focus:bg-white"
                      >
                        {LEAD_FORM_OPTIONS.locations.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-size"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                      >
                        Preferred Plot Size{" "}
                        <span className="font-normal text-muted">
                          (optional)
                        </span>
                      </label>
                      <select
                        id="lead-size"
                        name="plotSize"
                        value={form.plotSize}
                        onChange={(e) =>
                          updateField("plotSize", e.target.value)
                        }
                        className="mt-2 h-12 w-full border border-stone-border bg-cream/40 px-3.5 text-sm text-charcoal focus:border-forest focus:bg-white"
                      >
                        <option value="">Select range</option>
                        {LEAD_FORM_OPTIONS.plotSizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Optional budget & timeline */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-budget"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                      >
                        Approximate Budget{" "}
                        <span className="font-normal text-muted">
                          (optional)
                        </span>
                      </label>
                      <select
                        id="lead-budget"
                        name="budget"
                        value={form.budget}
                        onChange={(e) => updateField("budget", e.target.value)}
                        className="mt-2 h-12 w-full border border-stone-border bg-cream/40 px-3.5 text-sm text-charcoal focus:border-forest focus:bg-white"
                      >
                        <option value="">Select range</option>
                        {LEAD_FORM_OPTIONS.budgets.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-timeline"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                      >
                        Buying Timeline{" "}
                        <span className="font-normal text-muted">
                          (optional)
                        </span>
                      </label>
                      <select
                        id="lead-timeline"
                        name="buyingTimeline"
                        value={form.buyingTimeline}
                        onChange={(e) =>
                          updateField("buyingTimeline", e.target.value)
                        }
                        className="mt-2 h-12 w-full border border-stone-border bg-cream/40 px-3.5 text-sm text-charcoal focus:border-forest focus:bg-white"
                      >
                        <option value="">Select timeline</option>
                        {LEAD_FORM_OPTIONS.timelines.map((timeline) => (
                          <option key={timeline} value={timeline}>
                            {timeline}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <MathChallenge
                    idPrefix="lead"
                    question={challengeQuestion}
                    answer={challengeAnswer}
                    isLoading={isLoadingChallenge}
                    error={fieldErrors.challengeAnswer}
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

                  {/* Explicit un-checked consent */}
                  <div className="border-t border-stone-border pt-5">
                    <div className="flex items-start gap-2.5">
                      <input
                        id="lead-consent"
                        name="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) =>
                          updateField("consent", e.target.checked)
                        }
                        aria-invalid={Boolean(fieldErrors.consent)}
                        aria-describedby={
                          fieldErrors.consent ? "lead-consent-error" : undefined
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 accent-forest"
                      />
                      <label
                        htmlFor="lead-consent"
                        className="text-xs leading-relaxed text-muted"
                      >
                        By submitting, I agree that the advisory team may
                        contact me regarding this enquiry via phone or WhatsApp.
                        See our{" "}
                        <a
                          href={SITE_CONFIG.privacyPolicyHref}
                          className="text-charcoal underline underline-offset-2"
                        >
                          privacy notice
                        </a>
                        .
                      </label>
                    </div>
                    {fieldErrors.consent && (
                      <p
                        id="lead-consent-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-700"
                      >
                        {fieldErrors.consent}
                      </p>
                    )}
                  </div>

                  {/* Server / network error banner */}
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-13 w-full items-center justify-center gap-2 bg-forest px-6 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Submitting enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Me Plot Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
