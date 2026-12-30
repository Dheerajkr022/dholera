import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import type { LeadPayload } from "./validation";

export interface StoredLeadRecord {
  id: string;
  createdAt: string;
  consentTimestamp: string;
  consentTextVersion: string;
  name: string;
  mobile: string;
  sameNumberOnWhatsApp: boolean;
  interestedLocation: string;
  budget: string;
  plotSize: string;
  buyingTimeline: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  landingPage: string;
  referrer: string;
}

export interface StorageResult {
  id: string;
  destination: "webhook" | "local-jsonl";
}

/**
 * Persists a validated lead to the configured server-side CRM webhook
 * (`LEAD_WEBHOOK_URL`) or falls back to a local JSONL file (`data/leads.jsonl`)
 * so enquiries are genuinely saved during staging/local review.
 * Never exposes API secrets to the browser.
 */
export async function persistLead(
  payload: LeadPayload
): Promise<StorageResult> {
  const now = new Date().toISOString();
  const record: StoredLeadRecord = {
    id: crypto.randomUUID(),
    createdAt: now,
    consentTimestamp: now,
    consentTextVersion: payload.consentTextVersion,
    name: payload.name,
    mobile: payload.mobile,
    sameNumberOnWhatsApp: payload.sameNumberOnWhatsApp,
    interestedLocation: payload.interestedLocation,
    budget: payload.budget || "Not specified",
    plotSize: payload.plotSize || "Not specified",
    buyingTimeline: payload.buyingTimeline || "Not specified",
    utmSource: payload.utmSource,
    utmMedium: payload.utmMedium,
    utmCampaign: payload.utmCampaign,
    utmContent: payload.utmContent,
    utmTerm: payload.utmTerm,
    landingPage: payload.landingPage,
    referrer: payload.referrer,
  };

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  const webhookSecret = process.env.LEAD_WEBHOOK_SECRET;

  if (webhookUrl) {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (webhookSecret) {
      headers["Authorization"] = `Bearer ${webhookSecret}`;
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`CRM webhook rejected lead with HTTP ${response.status}`);
    }

    return { id: record.id, destination: "webhook" };
  }

  // Local durable JSONL persistence (staging / self-hosted fallback)
  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, "leads.jsonl");
  await mkdir(dataDir, { recursive: true });
  await appendFile(filePath, `${JSON.stringify(record)}\n`, { encoding: "utf8" });

  return { id: record.id, destination: "local-jsonl" };
}
