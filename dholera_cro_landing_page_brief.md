# Dholera Smart City -- CRO Landing Page Build Brief

## Next.js + React + Tailwind CSS

**Project goal:** Build a high-converting, trustworthy lead-generation
landing page for plots in/around Dholera, Gujarat. The page should feel
like a professionally art-directed real-estate campaign---not a generic
AI-generated template.

**Primary conversion:** Qualified enquiries from people interested in
buying a plot. **Secondary conversions:** WhatsApp enquiries and
click-to-call. **Audience:** Property buyers, investors, NRIs, business
owners and people researching Dholera's planned infrastructure.
**Primary CTA:** `Get Plot Details` **Secondary CTA:**
`Talk to an Advisor`

> Important publishing rule: Treat the plot price, plot-size
> availability, project names, approvals, ownership, connectivity,
> infrastructure timelines and developer claims as unverified until the
> advertiser supplies documentary proof. Do not imply government
> endorsement or guaranteed appreciation. Clearly distinguish
> operational infrastructure, projects under construction, announced
> proposals and long-term plans.

------------------------------------------------------------------------

# 1. Creative direction

## The visual idea

Create a premium, editorial real-estate experience using a strong
location-led story: 1. Start with a cinematic video that establishes the
scale and ambition of Dholera. 2. Explain why Dholera matters in plain
language. 3. Make the infrastructure story easy to scan and understand.
4. Show the buyer where the advertised plots are located. 5. Present the
plot offer transparently. 6. Build confidence with real media coverage,
site photographs, maps and verified documentation. 7. Ask for the lead
only after the visitor understands the opportunity, while keeping a
visible CTA available throughout.

## Avoid the "AI template" look

-   Do not use a generic purple/blue gradient, glowing cards, excessive
    glassmorphism, floating blobs or random abstract 3D shapes.
-   Do not use identical card layouts for every section.
-   Avoid overusing rounded pills, huge empty spaces and generic stock
    photos of people shaking hands.
-   Use real Dholera location photography, actual site footage, verified
    maps, authentic project imagery and genuine media logos/screenshots
    only where permitted.
-   Use a restrained palette: warm off-white `#F5F2EA`, charcoal
    `#202321`, deep green `#243D35`, muted sand `#C7B89B`, and white.
-   Typography suggestion: `Manrope` or `Inter` for body copy, paired
    with `DM Serif Display` or `Cormorant Garamond` for selected
    editorial headlines. Keep body text highly readable.
-   Use a clear grid, strong alignment, generous but purposeful spacing
    and varied section compositions.
-   Motion should be subtle: short fade/slide reveals, restrained
    counters only when sourced, and gentle video transitions. Respect
    `prefers-reduced-motion`.

## Image direction

Use authentic material wherever possible: - Dholera aerial / regional
landscape footage. - Real road and site access footage. - Actual project
construction or official project images, with source and date recorded
internally. - Real site visit photographs and plot demarcation images. -
A clean, legible location map with source attribution.

Never use an image of a different city or facility and label it as
Dholera. Do not use a Tata, Adani, Airbus or airport logo in a way that
implies sponsorship, partnership or endorsement.

------------------------------------------------------------------------

# 2. Page architecture and conversion flow

Recommended order:

1.  Sticky header
2.  Hero video section
3.  Why Dholera?
4.  Infrastructure -- overview
5.  Major infrastructure and industry stories
6.  Media features
7.  Gallery / site visuals
8.  Plot offer and price
9.  Dholera connectivity -- all directions
10. Location / micro-market focus
11. Lead form
12. FAQs
13. Final CTA and footer

**Conversion principle:** Keep one primary CTA label consistent across
the page. The hero, infrastructure, plot offer, location and final CTA
should all lead to the same enquiry form or a clearly labelled
WhatsApp/call action. Avoid competing CTAs.

------------------------------------------------------------------------

# 3. Detailed section-by-section content and UX

## Section 1 -- Sticky header

**Layout** - Left: brand logo (use the advertiser's actual brand name
and logo). - Right: `Why Dholera`, `Infrastructure`, `Plot Details`,
`Location`, `FAQs`. - Primary button: `Get Plot Details`. - Mobile:
logo + compact menu + visible CTA.

**Behaviour** - Header starts transparent over the hero and becomes
solid after scroll. - Anchor links scroll smoothly, with reduced-motion
fallback. - CTA opens the lead form section or a short form modal. - Do
not make the navigation too tall on mobile.

## Section 2 -- Hero video

**Purpose:** Immediately communicate the location, proposition and next
action.

**Suggested headline** \# A closer look at the future taking shape in
Dholera.

**Supporting copy** Explore plot opportunities in the Dholera region,
understand the infrastructure story and get clear details about
available locations, plot sizes and pricing.

**Offer strip** - Plot sizes starting from **180 sq. yd.** - Indicative
advertised rate: **₹15,000 per sq. yd.** - Availability and final price
subject to confirmation.

**CTAs** - Primary: `Get Plot Details` - Secondary: `Explore Dholera`

**Trust microcopy** Get the location, layout, availability and cost
details before you decide.

**Video treatment** - Use a real, licensed Dholera video with a dark
overlay for text contrast. - Desktop: wide cinematic video, ideally 16:9
or wider. - Mobile: use a separately cropped vertical video or a strong
poster image. - Autoplay muted, loop, plays inline; show controls or a
pause option. - Provide a poster image and fallback if video fails. -
Lazy-load video when appropriate; do not let it delay the first
meaningful paint. - Keep the headline, offer and CTA as HTML text, not
baked into the video.

**Conversion detail** A small lead form can be tested in the hero, but
do not overload the opening screen. Recommended initial version: one CTA
opening the full form, with a click-to-call option if a real phone
number is provided.

## Section 3 -- Why Dholera?

**Eyebrow:** THE BIGGER PICTURE

**Headline:** Why is Dholera getting attention?

**Copy** Dholera Special Investment Region (SIR) is a planned industrial
city in Gujarat. Its long-term vision brings together industrial
development, urban infrastructure and regional connectivity. For a plot
buyer, the important questions are practical: where is the land, what is
the legal status, what infrastructure is actually available, and what is
the total cost?

**Three editorial points** 1. **Planned industrial ecosystem** --
Dholera is being developed with an industrial and investment-led vision.
2. **Regional connectivity** -- Road, airport and proposed rail
connectivity are part of the wider development story. Clearly label each
project by its current status. 3. **Long-term urban planning** -- The
SIR plan includes infrastructure and urban systems intended to support
future activity.

**Visual** Use a large real location image with a small factual sidebar
or three distinct editorial blocks. Avoid generic icon cards.

**CTA:** `See Plot Locations`

## Section 4 -- Infrastructure overview

**Eyebrow:** CONNECTIVITY. INDUSTRY. CITY INFRASTRUCTURE.

**Headline:** Infrastructure shaping the Dholera story.

**Intro** Dholera's development is often discussed through a group of
major infrastructure and industrial projects. Here is a simple overview.
Project status and timelines should be checked against the latest
official updates before publication.

Use a status label for every project: - Operational - Under
construction - Approved / in development - Proposed / planned -
Announced -- status to be verified

Do not present all projects as completed or currently operational.

## Section 5 -- Key infrastructure stories

Build this as a varied editorial feature section, not a repetitive grid.
Use a mix of full-width feature rows, image/text split panels and a
compact mobile accordion.

### 5.1 Tata semiconductor plant

**Heading:** Semiconductor manufacturing in the Dholera development
story

**Draft copy:** The semiconductor ecosystem is one of the major
industrial developments associated with Dholera. Buyers should review
the latest official project announcements and construction updates to
understand the project's current stage.

**Asset:** Use an authentic, properly licensed project image. If
unavailable, use a neutral semiconductor manufacturing image and label
it as an illustrative image.

### 5.2 Adani data centre

**Heading:** Data infrastructure and the region's digital ambitions

**Draft copy:** Data-centre development has been discussed as part of
the wider investment story around the region. Confirm the project name,
location, developer involvement and status from a primary source before
making a specific claim.

### 5.3 Dholera International Airport

**Heading:** Planned aviation connectivity for the region

**Draft copy:** The airport is a major part of Dholera's long-term
connectivity narrative. Clearly communicate its current development
status and do not describe it as operational unless official sources
confirm that.

### 5.4 Ahmedabad--Dholera Expressway

**Heading:** Road connectivity between Ahmedabad and Dholera

**Draft copy:** The Ahmedabad--Dholera connectivity corridor is intended
to improve regional access. Show the route on a sourced map and label
the current construction / operational status accurately.

### 5.5 Semi high-speed rail corridor

**Heading:** A proposed rail link in the wider connectivity plan

**Draft copy:** Rail connectivity is part of the region's long-term
development discussion. Verify the approved route, project status and
timeline before presenting it as a confirmed service.

### 5.6 ABCD Building

**Heading:** A centre associated with Dholera's development

**Draft copy:** Explain the ABCD Building's actual role using an
official source. Use a real photograph and avoid unsupported claims
about the services or facilities available there.

### 5.7 Airbus manufacturing facility

**Heading:** Aerospace opportunity -- verify the exact project
connection

**Draft copy:** Do not state that Airbus has a manufacturing facility in
Dholera unless a primary source confirms the exact company, facility,
location and project status. If the reference is to a different Gujarat
project or an ecosystem proposal, explain that distinction accurately or
remove this item.

### 5.8 Kalpasar Dam / sea link

**Heading:** A wider regional infrastructure proposal

**Draft copy:** Kalpasar is a long-term regional infrastructure
proposal. Explain its relevance to Dholera only where an official plan
supports the connection. Label it proposed / planned if that is its
verified status.

**UX requirements for every infrastructure feature** - Project name. -
One-sentence plain-English explanation. - Status label with a source
date. - "What this could mean for the region" only if supported; avoid
investment-return promises. - Link or footnote to the primary source. -
Alt text for images. - No fabricated completion dates, job numbers,
investment figures or travel-time savings.

## Section 6 -- Media features

**Eyebrow:** IN THE NEWS

**Headline:** Dholera in the headlines.

**Copy** Explore selected news coverage and official announcements
related to Dholera's development.

**Design** - Use actual article screenshots, publication names,
headline, publication date and source link. - Use publication logos only
where permitted. - Each item should open the original article in a new
tab. - Do not invent media coverage or use a publication logo as an
endorsement. - If there are no verified clippings, hide the section
until genuine material is supplied.

## Section 7 -- Gallery

**Headline:** Take a closer look at the location.

**Suggested gallery categories** - Dholera region - Site and approach
roads - Nearby infrastructure - Plot layout and on-ground development -
Site visits

**UX** - Responsive masonry or editorial image grid. - Tap to open a
lightbox. - Add a short caption and location/date where known. - Use
real photos from the advertiser's actual site and identify illustrative
images clearly. - Do not show unrelated land as the advertised property.

## Section 8 -- Plot offer

**Eyebrow:** PLOT DETAILS

**Headline:** Explore plot options in Dholera.

**Offer** - **Starting plot size:** 180 sq. yd. (as supplied; confirm
availability) - **Advertised rate:** ₹15,000 per sq. yd. (as supplied;
confirm whether this is base price or all-inclusive)

**Illustrative calculation** 180 sq. yd. × ₹15,000 = **₹27,00,000**

This is only a basic land-rate calculation. It does not include taxes,
registration, stamp duty, development charges, maintenance, brokerage or
other applicable costs unless expressly confirmed.

**Suggested copy** Start with the plot size and location that suit your
plans. Request the current availability, approved layout, complete cost
sheet and legal documentation before making a decision.

**Information to show beside the offer** - Exact project / scheme
name. - Village and survey / khasra details, where applicable. - Plot
dimensions and road width. - Land-use classification. - Title and
ownership details. - Approval / authority details, with document numbers
and issuing authority. - Whether the quoted rate includes development
and other charges. - Payment schedule and cancellation / refund terms. -
Availability date and last-updated date.

**CTA:** `Request Current Availability`

**Critical:** Do not claim "RERA approved", "NA", "government approved",
"clear title" or "guaranteed return" without documents and legal review.
If RERA registration applies, show the valid registration details. If it
does not apply, do not imply otherwise.

## Section 9 -- Dholera: access from all directions

**Headline:** Understand how Dholera connects to the region.

**Copy** Explore Dholera's regional access through the road, airport and
rail infrastructure planned or being developed around the SIR. The map
should make it easy to understand the location---not promise a travel
time that has not been verified.

**Visual** - Use a real, sourced map with north arrow, labels and
legend. - Mark Ahmedabad, Dholera SIR, the advertised project location
and relevant verified routes. - Distinguish operational roads from
under-construction and proposed corridors using different line styles
and a visible legend. - Include source and "map not to scale" where
appropriate. - Do not draw an invented route or claim "all directions
available" without explaining what it means.

**CTA:** `Get the Exact Location`

## Section 10 -- Project / micro-market locations

The supplied names are: - Presarena - Deep City - Sky City - Adhelai -
Pipli - Aakru - Kanatalav

**Focus areas:** Adhelai and Pipli.

**Recommended presentation** Use a map-led location section, followed by
a concise list of the project / village names. Do not present these
names as equivalent categories: some may be project brands and others
may be villages or localities. Confirm spelling, official names,
boundaries and the relationship between each named project and the land
being offered.

**Headline:** Explore the locations around your Dholera plans.

**Supporting copy** Looking at a plot? Start with the exact village,
project boundary and route to the site. Our team can share the location
pin, layout and available plot details for the focus areas.

**Focus feature -- Adhelai and Pipli** - Show separate, verified
location pins. - Add real site photos for each focus area. - State the
exact distance only after measuring from a verified point and
documenting the route. - Link each area to its available layout and plot
inventory. - Do not imply that every named project is owned, developed
or approved by the advertiser.

## Section 11 -- Lead generation form

**Headline:** Get the latest plot details.

**Supporting copy** Tell us what you are looking for. Our team can share
the location, available plot sizes, current pricing and the documents
you should review.

**Recommended fields** 1. Full name -- required. 2. Mobile number --
required; validate Indian mobile format. 3. WhatsApp number -- optional
checkbox: "Use the same number for WhatsApp." 4. Interested location --
dropdown: Adhelai, Pipli, Other / Not sure. 5. Approximate budget --
optional dropdown with ranges supplied and approved by the advertiser.
6. Preferred plot size -- dropdown: 180--300 sq. yd., 300--500 sq. yd.,
500+ sq. yd., Not sure. Adjust only if inventory supports these ranges.
7. Buying timeline -- optional: Immediately, Within 3 months, 3--6
months, Just researching.

**Submit button:** `Send Me Plot Details`

**Privacy microcopy** By submitting, you agree that the team may contact
you about your enquiry. Link to the privacy policy. Add any consent
language required by the advertiser's legal counsel and applicable
Indian privacy / telecom rules. Do not pre-tick marketing consent.

**Form UX** - Keep the form to one column on mobile. - Use inline
validation and clear error messages. - Preserve entered values if
validation fails. - Show a loading state during submission and prevent
duplicate submissions. - On success, show a clear confirmation and the
expected next step. - Do not show a fake success message if the lead was
not saved. - Send the lead to the agreed CRM / database / webhook and
record UTM parameters. - Add server-side validation, spam protection and
rate limiting. - Store consent timestamp and consent text version where
appropriate.

**Thank-you state** "Thank you. Your enquiry has been received. Our team
will contact you to share the requested plot details."

If WhatsApp follow-up is part of the process, offer a real WhatsApp link
only after the user submits or explicitly chooses it.

## Section 12 -- FAQs

Use concise answers, and ensure all legal, pricing and project-status
answers are checked by the advertiser before publishing.

**1. Where is Dholera located?**\
Dholera is in Gujarat, India, within the Dholera Special Investment
Region. Add a verified map and official location reference.

**2. What plot sizes are available?**\
The current advertised starting size is 180 sq. yd. Actual sizes and
availability should be confirmed with the sales team.

**3. What is the advertised price per square yard?**\
The supplied indicative rate is ₹15,000 per sq. yd. Ask for a current
written cost sheet to confirm the final price and additional charges.

**4. What is the approximate basic price of a 180 sq. yd. plot?**\
At ₹15,000 per sq. yd., the basic calculation is ₹27 lakh, before
applicable taxes, registration and other charges.

**5. Which locations should I enquire about?**\
The supplied focus areas are Adhelai and Pipli. Ask for the exact
project name, site pin and layout for the available inventory.

**6. Is the land approved?**\
Approval depends on the exact parcel and project. Request the relevant
approval documents, land-use details and issuing authority. Do not rely
on a general claim about Dholera.

**7. Is the plot freehold?**\
This must be confirmed from the title documents and sale terms for the
specific parcel. Ask the sales team for documentary proof.

**8. Are the airport and expressway operational?**\
Infrastructure projects can be at different stages. The team should
share the latest official status and source date for each project. Do
not assume a planned project is operational.

**9. Can I visit the site?**\
If site visits are genuinely available, the team can coordinate a visit
after confirming the location and schedule.

**10. What documents should I check before buying?**\
Review title chain, ownership, encumbrance details, land-use
classification, layout approvals, access rights, applicable
registrations, agreement terms and the complete cost sheet with an
independent property lawyer.

**11. Are returns guaranteed?**\
No property appreciation or rental return should be guaranteed. Property
values can rise or fall and depend on many factors.

**12. How can I receive the location and price details?**\
Submit the enquiry form with your contact number and preferred location.
The team can share the current details.

## Section 13 -- Final CTA

**Headline:** Make an informed decision about your Dholera plot.

**Copy** Get the exact location, current availability, layout and
complete cost details before you take the next step.

**CTA:** `Get Plot Details`

**Secondary action:** `Call the Sales Team` (only if a verified phone
number is supplied).

## Footer

Include: - Advertiser / developer legal name and registered address. -
Verified phone, email and office address. - Privacy policy and terms. -
Disclaimer. - Map / project information source notes. - Social links
only if active and official.

**Suggested disclaimer** "Information on this page is for general
information and enquiry purposes. Infrastructure status, project
timelines, plot availability, pricing and approvals may change and must
be independently verified. Images may be illustrative unless
specifically identified as actual site photographs. The advertised rate
and plot size are subject to written confirmation and applicable
charges. Nothing on this page is a guarantee of returns or property
appreciation. Buyers should verify title, approvals, land use and all
transaction documents with qualified independent professionals before
making a purchase."

------------------------------------------------------------------------

# 4. CRO strategy

## Primary conversion path

Ad / social post / search result → landing page → understand Dholera →
review infrastructure → inspect location and plot offer → submit enquiry
→ CRM → sales follow-up.

## CTA placement

-   Hero: one prominent CTA.
-   After "Why Dholera": text CTA.
-   After infrastructure: CTA.
-   Plot offer: high-visibility CTA.
-   Location section: CTA.
-   Lead form: main conversion point.
-   Footer: final CTA.

Keep the button wording consistent. Use a sticky mobile bottom bar with
`Get Plot Details` and `Call` only when the phone number is verified.

## Reduce form friction

-   Ask only for information sales genuinely needs.
-   Name + mobile number should be the minimum required fields.
-   Keep budget, plot size and timeline optional unless the sales team
    has a clear reason to require them.
-   Explain what happens after submission.
-   Avoid asking the same information twice.
-   Do not use fake countdowns, false scarcity, fabricated buyer counts
    or guaranteed-return language.

## Trust signals that matter for land buyers

-   Exact map pin and site boundary.
-   Actual site photographs with dates.
-   Plot layout and dimensions.
-   Title and approval documents.
-   Transparent all-inclusive cost sheet.
-   Clear advertiser identity and contact information.
-   Genuine media coverage.
-   Clear distinction between current infrastructure and future plans.

## Lead quality

Capture: - `utm_source` - `utm_medium` - `utm_campaign` -
`utm_content` - `utm_term` - landing page URL - referrer - timestamp -
selected location - selected plot-size range - consent status

Do not use hidden fields to infer sensitive personal characteristics.

## Measurement plan

Track these events: - `page_view` - `hero_video_play` -
`hero_cta_click` - `infrastructure_section_view` - `plot_offer_view` -
`location_cta_click` - `lead_form_start` - `lead_form_error` -
`lead_form_submit` - `lead_form_success` - `whatsapp_click` -
`phone_click`

Use GA4 / Google Tag Manager and the advertiser's approved CRM or lead
endpoint. Ensure the success event fires only after the server confirms
that the lead has been saved. Deduplicate events and test consent
behaviour.

## A/B tests

Run one meaningful test at a time: 1. Hero headline: future-focused vs
location-and-price-focused. 2. CTA: `Get Plot Details` vs
`Check Availability`. 3. Form: short form vs short form plus optional
qualification fields. 4. Hero: video vs optimized static image. 5. Plot
offer: show basic 180 sq. yd. calculation vs request-price CTA. 6. Form
position: after location section vs a shorter form preview higher on the
page.

Judge tests on qualified leads and sales acceptance---not just button
clicks or raw form volume.

------------------------------------------------------------------------

# 5. Technical implementation brief

## Recommended stack

-   Next.js App Router
-   React
-   TypeScript
-   Tailwind CSS
-   Server Actions or a secure API route for lead submission
-   CRM / database integration selected by the advertiser
-   GA4 + Google Tag Manager
-   Optional: Cloudinary or another image/video CDN

## Suggested project structure

``` text
app/
  layout.tsx
  page.tsx
  globals.css
  api/
    leads/
      route.ts
components/
  Header.tsx
  MobileCtaBar.tsx
  HeroVideo.tsx
  SectionHeading.tsx
  WhyDholera.tsx
  InfrastructureOverview.tsx
  InfrastructureFeature.tsx
  MediaFeatures.tsx
  Gallery.tsx
  PlotOffer.tsx
  ConnectivityMap.tsx
  LocationFocus.tsx
  LeadForm.tsx
  FAQ.tsx
  FinalCTA.tsx
  Footer.tsx
  VideoFallback.tsx
lib/
  validation.ts
  lead-storage.ts
  analytics.ts
  utm.ts
public/
  images/
  videos/
```

## Component guidance

-   Keep page sections as separate components.
-   Store repeated infrastructure content in typed data objects.
-   Use semantic HTML: `header`, `nav`, `main`, `section`, `form`,
    `footer`.
-   Use one H1 only. Maintain logical H2 / H3 hierarchy.
-   Use real buttons for actions and anchors for navigation.
-   Ensure every form field has a visible label.
-   Add keyboard focus styles and accessible error announcements.
-   Use `next/image` for responsive images and dimensions to prevent
    layout shift.
-   Use a poster image for the hero video.
-   Avoid loading large videos on mobile data by default.
-   Use dynamic imports only where they improve loading performance.
-   Keep client components limited to interactive areas.

## Lead endpoint requirements

`POST /api/leads`

Example payload:

``` json
{
  "name": "Example Buyer",
  "mobile": "9876543210",
  "sameNumberOnWhatsApp": true,
  "interestedLocation": "Pipli",
  "budget": "Not specified",
  "plotSize": "180–300 sq. yd.",
  "buyingTimeline": "Within 3 months",
  "consent": true,
  "utmSource": "instagram",
  "utmMedium": "paid_social",
  "utmCampaign": "dholera_leads",
  "landingPage": "/dholera"
}
```

The example is illustrative. Do not hardcode sample personal details or
treat the example as a real lead.

**Server-side checks** - Validate and normalize all fields. - Validate
mobile number. - Verify consent. - Reject unexpected fields and
oversized payloads. - Apply rate limiting and bot protection. - Store
lead securely. - Return a success response only after persistence
succeeds. - Log failures without exposing personal data in
client-visible errors. - Never expose CRM API keys or secrets in browser
code.

## SEO and sharing

**Suggested title:** Dholera Plots \| Explore Locations, Sizes & Current
Pricing

**Suggested meta description:** Explore plot opportunities in the
Dholera region. Request current availability, location details, plot
sizes, pricing and documentation from the sales team.

-   Add canonical URL.
-   Add Open Graph title, description and a genuine campaign image.
-   Use descriptive image alt text.
-   Add LocalBusiness / Organization structured data only for the real
    advertiser and verified business details.
-   Do not add misleading real-estate schema or fabricated ratings.
-   Keep important page copy rendered in HTML.

## Performance targets

Aim for good Core Web Vitals: - Optimize the hero poster and first
viewport. - Lazy-load below-the-fold imagery. - Compress images and
serve modern formats. - Avoid autoplay audio. - Defer nonessential
third-party scripts. - Prevent layout shift by reserving media
dimensions. - Test on mid-range Android devices and slower mobile
networks.

------------------------------------------------------------------------

# 6. Content and asset checklist before launch

The developer / marketing team must collect:

-   Brand name, logo and brand guidelines.
-   Real Dholera video and usage rights.
-   Real photographs of the advertised land.
-   Exact site address, map pin and boundary.
-   Confirmed village / locality spellings.
-   Approved layout and plot inventory.
-   Written confirmation of 180 sq. yd. starting size.
-   Written confirmation of ₹15,000 per sq. yd. and what it includes.
-   Title / ownership and land-use documents.
-   Approval details and applicable registration details.
-   Current status and official sources for every infrastructure claim.
-   Genuine media links and permitted logos.
-   Sales phone number, WhatsApp number and email.
-   Privacy policy and consent wording.
-   CRM / webhook details and lead owner.
-   Sales response-time commitment, if one is to be advertised.

**Do not launch with placeholder facts presented as verified claims.**

------------------------------------------------------------------------

# 7. Acceptance checklist

## Design

-   [ ] Looks like a premium, human-designed real-estate campaign.
-   [ ] No generic AI-style gradients, glass cards or decorative
    clutter.
-   [ ] Distinct visual rhythm across sections.
-   [ ] Mobile layout is designed, not merely squeezed down.
-   [ ] Real imagery is used and correctly labelled.

## Content and trust

-   [ ] All infrastructure statuses checked against current primary
    sources.
-   [ ] No unsupported Airbus / Adani / Tata project claims.
-   [ ] Price and plot size confirmed in writing.
-   [ ] Exact land location and legal documents are available.
-   [ ] Media features are genuine.
-   [ ] Disclaimers and privacy policy are visible.

## CRO and tracking

-   [ ] One clear primary CTA.
-   [ ] Form is short and usable on mobile.
-   [ ] Form success only fires after lead storage succeeds.
-   [ ] UTM parameters are saved.
-   [ ] GA4 events tested.
-   [ ] WhatsApp and call links tested.
-   [ ] CRM receives the lead and sales team can follow up.

## Engineering

-   [ ] Responsive across mobile, tablet and desktop.
-   [ ] Keyboard accessible.
-   [ ] Labels, errors and focus states work.
-   [ ] Server-side validation and spam protection enabled.
-   [ ] No API secrets in client code.
-   [ ] Performance and Core Web Vitals checked.
-   [ ] 404, failure and success states tested.

------------------------------------------------------------------------

# 8. Final instruction to the developer / AI coding agent

Build the page as a complete, production-minded lead-generation
experience using Next.js App Router, React, TypeScript and Tailwind CSS.
Follow the section order and content strategy in this brief. The visual
result must feel like a premium property developer's campaign, with real
editorial hierarchy, restrained typography, authentic imagery and varied
layouts. Do not create generic repeated cards or invent facts.

Use the supplied plot offer---180 sq. yd. starting size and ₹15,000 per
sq. yd.---as advertiser-provided draft information, but make it easy to
update and display it only after confirmation. Build the lead form with
validation, consent, secure server submission, UTM capture and a real
success state. Keep all infrastructure claims status-labelled and
source-backed. Where evidence or assets are missing, use clearly marked
content placeholders in the code and do not publish them as facts.

**The page's success metric is qualified, contactable enquiries that the
sales team can follow up---not visual effects, scroll depth or raw
button clicks.**

# 9. Research references to verify before publishing

The requested Gujarat Dholera portal (`https://dholera.gujarat.gov.in/`) should be used as the primary project reference during final content approval. It could not be retrieved by the research browser during preparation of this brief, so the following government / official references were used as additional context and should be rechecked for the latest updates:

- DPIIT / Government of India, Dholera SIR project status and activation-area infrastructure: https://www.dpiit.gov.in/static/uploads/2026/06/2eb9500020074cc3c620581ac987788f.pdf
- Press Information Bureau / Ministry of Railways, Ahmedabad (Sarkhej)–Dholera Semi High-Speed Double Line project approval (13 May 2026): https://indianrailways.gov.in/public/cms/downloadCmsDoc?filePath=%2Fopt%2Fmount%2FIndianRailways%2FuploadedFile%2F17805574484693.pdf
- Press Information Bureau, “Dholera SIR: An Integrated Industrial City” (November 2026): https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10400_20261106_19520601.pdf

These references do not validate the advertiser’s specific land parcel, title, plot inventory, approvals, rate, or the named private developments. Obtain parcel-specific documents and current primary-source confirmation before making those claims in the live landing page.
