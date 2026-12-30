import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_CONFIG.brandName}`,
  description:
    "How personal information submitted through enquiry forms on this website is collected, used, stored, and protected.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Privacy & Data Protection"
      title="Privacy Policy"
      subtitle="This policy explains what information we collect when you submit a plot enquiry, how we use it, and the choices you have."
      currentPath="/privacy-policy"
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          1. Who We Are
        </h2>
        <p>
          This website is operated by{" "}
          <strong className="text-charcoal">{SITE_CONFIG.legalName}</strong>,
          registered at {SITE_CONFIG.registeredAddress}. Replace these
          placeholder details with the verified legal entity name and contact
          details prior to running live campaigns.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          2. Information We Collect
        </h2>
        <p>
          When you submit the enquiry form, we collect only the details you
          provide directly and basic campaign attribution fields:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Full name and 10-digit Indian mobile number (required).</li>
          <li>Whether the same number may be used for WhatsApp follow-up.</li>
          <li>
            Optional enquiry preferences: interested locality, approximate
            budget range, preferred plot size, and buying timeline.
          </li>
          <li>
            Consent record: your confirmation checkbox status, timestamp, and
            consent text version.
          </li>
          <li>
            Attribution metadata: UTM parameters (
            <code className="rounded bg-cream-dark px-1 py-0.5 text-xs">
              utm_source
            </code>
            ,{" "}
            <code className="rounded bg-cream-dark px-1 py-0.5 text-xs">
              utm_medium
            </code>
            ,{" "}
            <code className="rounded bg-cream-dark px-1 py-0.5 text-xs">
              utm_campaign
            </code>
            ,{" "}
            <code className="rounded bg-cream-dark px-1 py-0.5 text-xs">
              utm_content
            </code>
            ,{" "}
            <code className="rounded bg-cream-dark px-1 py-0.5 text-xs">
              utm_term
            </code>
            ), landing page path, and HTTP referrer.
          </li>
        </ul>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          3. How We Use Your Information
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            To contact you regarding your plot enquiry and share requested
            locations, layouts, availability, and written cost sheets.
          </li>
          <li>
            To coordinate site visits or document reviews if you ask for them.
          </li>
          <li>
            To measure which advertising channels generate genuine enquiries and
            prevent spam or duplicate submissions.
          </li>
        </ul>
        <p>
          We do not sell your personal contact information to unrelated third
          parties.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          4. Legal Basis &amp; Consent
        </h2>
        <p>
          We process your enquiry details based on the explicit consent you
          provide by ticking the unchecked consent box before submitting the
          form. You may withdraw consent or request deletion of your enquiry
          record at any time by contacting our team using the verified contact
          details published on this site.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          5. Storage, Security &amp; Retention
        </h2>
        <p>
          Submitted enquiries are validated server-side and stored in the
          designated CRM or secure server storage configured for this site. API
          credentials and secrets are kept strictly on the server. We retain
          enquiry records only for as long as necessary to respond to your
          request, meet legal or compliance obligations, and resolve disputes.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          6. Your Rights &amp; Grievance Contact
        </h2>
        <p>
          Under applicable Indian data protection and telecom regulations
          (including the Digital Personal Data Protection Act, 2023 as notified),
          you may request access, correction, or erasure of your personal data,
          or opt out of further calls/messages. Update this section with the
          advertiser’s named Grievance Officer email and phone number before
          publication.
        </p>
      </section>
    </LegalPageLayout>
  );
}
