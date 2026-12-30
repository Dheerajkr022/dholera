# Dholera Smart City — CRO Landing Page

Next.js App Router + React + TypeScript + Tailwind CSS implementation of [dholera_cro_landing_page_brief.md](./dholera_cro_landing_page_brief.md).

## Commands

```bash
npm install
npm run dev       # Start local dev server
npm run typecheck # Run TypeScript checks
npm run build     # Production build
npm run start     # Serve production build
```

## Before Launching Live

All advertiser-supplied draft facts, status labels, legal entity details, and media links live in `data/site.ts`. Before publishing paid campaigns:

1. **Identity & Contact:** Replace `brandName`, `legalName`, `registeredAddress`, `verifiedPhone`, `verifiedWhatsAppNumber`, `contactEmail`, and `canonicalUrl` in `SITE_CONFIG`.
2. **Offer Confirmation:** Confirm `startingSizeSqYd` (180 sq. yd.), `ratePerSqYdINR` (₹15,000), and all-inclusive vs. base pricing terms in writing. Fill in exact project name, village/survey details, land use, title, approvals, and payment terms.
3. **Media Assets:** Current images in `public/images/` are clearly labelled illustrative visuals. Replace them with real, dated Dholera / site photography and licensed hero video (`SITE_CONFIG.heroVideo`).
4. **Media Features:** `VERIFIED_MEDIA_FEATURES` is empty so the section stays hidden until real news links and permitted screenshots are supplied.
5. **Infrastructure Status:** Recheck all source links and status badges against the latest official updates at `https://dholera.gujarat.gov.in/`.
6. **CRM Integration:** Set `LEAD_WEBHOOK_URL` (and optional `LEAD_WEBHOOK_SECRET`) in `.env.local` or your host environment. When unset, `POST /api/leads` persists leads to `data/leads.jsonl`.
