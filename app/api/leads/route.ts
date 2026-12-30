import { NextResponse } from "next/server";
import { leadPayloadSchema } from "@/lib/validation";
import { persistLead } from "@/lib/lead-storage";
import { verifyMathChallenge } from "@/lib/challenge";

// Simple in-memory sliding window rate limiter (per process).
// Replace with Redis / Upstash rate limiting in multi-instance production.
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const MAX_BODY_BYTES = 16 * 1024;

const ipBuckets = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (ipBuckets.get(clientKey) ?? []).filter(
    (ts) => ts > windowStart
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(clientKey, timestamps);
    return true;
  }

  timestamps.push(now);
  ipBuckets.set(clientKey, timestamps);
  return false;
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 413 }
      );
    }

    const clientKey = getClientKey(request);
    if (isRateLimited(clientKey)) {
      return NextResponse.json(
        {
          error:
            "Too many enquiry attempts from this connection. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 413 }
      );
    }

    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { error: "Invalid request format." },
        { status: 400 }
      );
    }

    const validation = leadPayloadSchema.safeParse(parsedBody);
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of validation.error.issues) {
        const key = issue.path[0] ? String(issue.path[0]) : "form";
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }

      return NextResponse.json(
        {
          error: "Please check the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot check: silently reject spam without persisting
    if (validation.data.website && validation.data.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, id: "ignored" },
        { status: 202 }
      );
    }

    // Verify server-signed arithmetic challenge before saving lead
    const challengeCheck = verifyMathChallenge(
      validation.data.challengeToken,
      validation.data.challengeAnswer
    );
    if (!challengeCheck.valid) {
      return NextResponse.json(
        {
          error: challengeCheck.reason,
          fieldErrors: { challengeAnswer: challengeCheck.reason },
        },
        { status: 400 }
      );
    }

    const saved = await persistLead(validation.data);

    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        message:
          "Thank you. Your enquiry has been received. Our team will contact you to share the requested plot details.",
      },
      { status: 201 }
    );
  } catch (err) {
    // Log technical failure internally without leaking personal data or internals
    console.error("[api/leads] Failed to persist lead", {
      reason: err instanceof Error ? err.message : "unknown_error",
    });

    return NextResponse.json(
      {
        error:
          "We could not save your enquiry right now. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}
