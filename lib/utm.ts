export interface UtmAttribution {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  landingPage: string;
  referrer: string;
}

const STORAGE_KEY = "dholera_utm_attribution_v1";

export function captureUtmAttribution(): UtmAttribution {
  if (typeof window === "undefined") {
    return {
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      utmContent: "",
      utmTerm: "",
      landingPage: "",
      referrer: "",
    };
  }

  const params = new URLSearchParams(window.location.search);
  const incoming: UtmAttribution = {
    utmSource: params.get("utm_source") ?? "",
    utmMedium: params.get("utm_medium") ?? "",
    utmCampaign: params.get("utm_campaign") ?? "",
    utmContent: params.get("utm_content") ?? "",
    utmTerm: params.get("utm_term") ?? "",
    landingPage: window.location.pathname,
    referrer: document.referrer || "",
  };

  try {
    const hasIncomingUtm = Boolean(
      incoming.utmSource ||
        incoming.utmMedium ||
        incoming.utmCampaign ||
        incoming.utmContent ||
        incoming.utmTerm
    );

    if (hasIncomingUtm) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(incoming));
      return incoming;
    }

    const storedRaw = window.sessionStorage.getItem(STORAGE_KEY);
    if (storedRaw) {
      const parsed = JSON.parse(storedRaw) as Partial<UtmAttribution>;
      return {
        utmSource: parsed.utmSource ?? "",
        utmMedium: parsed.utmMedium ?? "",
        utmCampaign: parsed.utmCampaign ?? "",
        utmContent: parsed.utmContent ?? "",
        utmTerm: parsed.utmTerm ?? "",
        landingPage: parsed.landingPage || incoming.landingPage,
        referrer: parsed.referrer || incoming.referrer,
      };
    }
  } catch {
    // Ignore sessionStorage restrictions in private browsing modes
  }

  return incoming;
}
