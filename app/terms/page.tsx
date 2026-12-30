import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${SITE_CONFIG.brandName}`,
  description:
    "Terms governing use of this Dholera plot information and enquiry website.",
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Website Terms"
      title="Terms & Conditions"
      subtitle="By accessing this website or submitting an enquiry, you agree to the terms below."
      currentPath="/terms"
    >
      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          1. Purpose of This Website
        </h2>
        <p>
          This website provides general information about Dholera and allows visitors to request current plot
          availability, location details, pricing, and supporting documents. It
          does not constitute an offer for sale, a binding quotation, or legal,
          tax, or investment advice.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          2. Pricing, Availability &amp; Plot Details
        </h2>
        <p>
          Any plot size (such as {SITE_CONFIG.offer.startingSizeSqYd} sq. yd.) or
          indicative rate displayed on this site is draft advertiser-supplied
          information and is subject to written confirmation. Final pricing,
          taxes, stamp duty, registration, development charges, payment
          schedules, and refund terms are governed solely by the executed
          written agreement for the specific parcel.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          3. Buyer Due Diligence
        </h2>
        <p>
          Before paying any booking amount or signing any agreement, buyers are
          responsible for independently verifying ownership, title chain,
          encumbrances, land-use classification, layout approvals, road access
          rights, applicable registrations, and actual site boundaries with a
          qualified property lawyer and licensed surveyor.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          4. Intellectual Property &amp; Third-Party References
        </h2>
        <p>
          All original text, layout, and design elements on this site belong to
          the respective publisher or licensor. Third-party project names,
          government documents, and official portals referenced on this site
          belong to their respective owners and are cited solely for context—no
          partnership, sponsorship, or endorsement is implied.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          5. Acceptable Use &amp; Enquiries
        </h2>
        <p>
          You agree not to submit false or unauthorized contact information,
          attempt automated spam submissions, or interfere with the site’s
          security or lead-capture endpoint. We reserve the right to ignore or
          block abusive submissions.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          6. Changes &amp; Governing Law
        </h2>
        <p>
          These terms may be updated as project information or legal
          requirements change. Any disputes arising from the use of this website
          shall be governed by the laws of India, subject to the jurisdiction of
          the appropriate courts in Gujarat (confirm exact city with legal
          counsel before publication).
        </p>
      </section>
    </LegalPageLayout>
  );
}
