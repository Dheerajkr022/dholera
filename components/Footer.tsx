import Link from "next/link";
import Image from "next/image";
import { DISCLAIMER_TEXT, NAV_LINKS, POLICY_LINKS, SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-forest-deep pb-24 pt-16 text-cream/80 md:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Advertiser identity */}
          <div className="sm:col-span-2 lg:col-span-6">
            <Link href="/" className="inline-block" aria-label={SITE_CONFIG.brandName}>
              <Image
                src="/images/saksham-realtors-logo.png"
                alt={SITE_CONFIG.brandName}
                width={242}
                height={88}
                className="h-11 w-auto object-contain"
              />
            </Link>
            {SITE_CONFIG.registeredAddress && (
              <p className="mt-3 max-w-md text-xs leading-relaxed text-cream/70">
                {SITE_CONFIG.registeredAddress}
              </p>
            )}
            {(SITE_CONFIG.verifiedPhoneDisplay || SITE_CONFIG.contactEmail) && (
              <div className="mt-4 space-y-1 text-xs text-sand-light">
                {SITE_CONFIG.verifiedPhoneDisplay && (
                  <p>Phone: {SITE_CONFIG.verifiedPhoneDisplay}</p>
                )}
                {SITE_CONFIG.contactEmail && (
                  <p>Email: {SITE_CONFIG.contactEmail}</p>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
              Sections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Legal Pages */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
              Policies &amp; Legal
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POLICY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer & Privacy Note */}
        <div
          id="disclaimer"
          className="mt-8 space-y-3 text-xs leading-relaxed text-cream/65"
        >
          <p>{DISCLAIMER_TEXT}</p>
          <p id="privacy-note">
            Privacy notice: Details submitted through the enquiry form are used
            solely to follow up regarding your plot enquiry. Read our full{" "}
            <Link
              href={SITE_CONFIG.privacyPolicyHref}
              className="text-sand-light underline underline-offset-2 hover:text-white"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href={SITE_CONFIG.termsHref}
              className="text-sand-light underline underline-offset-2 hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
            .
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-cream/55">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Draft campaign
            build — verify all advertiser details before launch.
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {POLICY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
