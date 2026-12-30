import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { DISCLAIMER_TEXT, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `Disclaimer | ${SITE_CONFIG.brandName}`,
  description:
    "Important disclaimer regarding illustrative imagery, infrastructure status, indicative pricing, and non-guaranteed returns.",
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Important Notice"
      title="Disclaimer"
      subtitle="Please read this notice carefully before relying on any regional context, image, or indicative figure shown on this website."
      currentPath="/disclaimer"
    >
      <section className="border-l-2 border-forest bg-white p-6 text-charcoal">
        <p className="leading-relaxed">{DISCLAIMER_TEXT}</p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          1. No Government or Corporate Endorsement
        </h2>
        <p>
          This website is a private real-estate enquiry page and is not an
          official portal of the Government of India, Government of Gujarat,
          Dholera Special Investment Region Development Authority (DSIRDA), or
          any private corporation referenced in regional news context. Mention of
          public infrastructure or industrial ecosystems does not imply
          affiliation, sponsorship, or endorsement.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          2. Infrastructure Status &amp; Timelines
        </h2>
        <p>
          Infrastructure projects in and around Dholera—including road
          corridors, airport works, rail proposals, civic buildings, and
          regional plans—are at varying stages of development. Status labels on
          this page reflect general context only and must be rechecked against
          primary official notifications (such as{" "}
          <a
            href="https://dholera.gujarat.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-forest underline underline-offset-4"
          >
            dholera.gujarat.gov.in
          </a>
          , DPIIT, PIB, and Ministry of Railways releases) before making any
          decision.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          3. Illustrative Visuals &amp; Schematic Map
        </h2>
        <p>
          Images labelled as illustrative are used purely to convey regional
          scale, architectural context, or plot typology. They are not dated
          progress photographs of any specific parcel unless explicitly captioned
          otherwise. The connectivity diagram is a schematic orientation visual
          and is not drawn to scale or intended for navigation.
        </p>
      </section>

      <section className="space-y-3 border-t border-stone-border pt-7">
        <h2 className="font-serif text-2xl font-normal text-charcoal">
          4. No Guarantee of Appreciation or Returns
        </h2>
        <p>
          Land and property investments carry market, legal, liquidity, and
          infrastructure-timeline risks. Nothing on this site guarantees capital
          appreciation, resale demand, rental income, or completion timelines.
        </p>
      </section>
    </LegalPageLayout>
  );
}
