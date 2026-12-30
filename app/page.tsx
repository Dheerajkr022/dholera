import { Header } from "@/components/Header";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { HeroVideo } from "@/components/HeroVideo";
import { WhyDholera } from "@/components/WhyDholera";
import { WhatSetsUsApart } from "@/components/WhatSetsUsApart";
import { InfrastructureOverview } from "@/components/InfrastructureOverview";
import { ActivationInfrastructure } from "@/components/ActivationInfrastructure";
import { OngoingDevelopments } from "@/components/OngoingDevelopments";
import { MediaFeatures } from "@/components/MediaFeatures";
import { Gallery } from "@/components/Gallery";
import { PlotOffer } from "@/components/PlotOffer";
import { ZoningOverview } from "@/components/ZoningOverview";
import { ConnectivityMap } from "@/components/ConnectivityMap";
import { LocationFocus } from "@/components/LocationFocus";
import { LeadForm } from "@/components/LeadForm";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroVideo />
        <WhyDholera />
        <WhatSetsUsApart />
        <InfrastructureOverview />
        <ActivationInfrastructure />
        <OngoingDevelopments />
        <MediaFeatures />
        <Gallery />
        <PlotOffer />
        <ZoningOverview />
        <ConnectivityMap />
        <LocationFocus />
        <LeadForm />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
