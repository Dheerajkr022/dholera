import crypto from "node:crypto";

const CHALLENGE_TTL_MS = 10 * 60 * 1000; // 10 minutes

// Per-process secret fallback if env var is not configured.
// Set CHALLENGE_SECRET in production so tokens remain valid across instances.
const RUNTIME_SECRET =
  process.env.CHALLENGE_SECRET ||
  process.env.LEAD_WEBHOOK_SECRET ||
  crypto.randomBytes(32).toString("hex");

export interface ChallengePayload {
  a: number;
  b: number;
  exp: number;
}

export interface GeneratedChallenge {
  question: string;
  token: string;
}

function sign(encodedPayload: string): string {
  return crypto
    .createHmac("sha256", RUNTIME_SECRET)
    .update(encodedPayload)
    .digest("base64url");
}

export function createMathChallenge(): GeneratedChallenge {
  const a = crypto.randomInt(1, 10);
  const b = crypto.randomInt(1, 10);
  const payload: ChallengePayload = {
    a,
    b,
    exp: Date.now() + CHALLENGE_TTL_MS,
  };

  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = sign(encoded);

  return {
    question: `${a} + ${b}`,
    token: `${encoded}.${signature}`,
  };
}

export function verifyMathChallenge(
  token: string,
  userAnswer: string
): { valid: true } | { valid: false; reason: string } {
  if (!token || !token.includes(".")) {
    return {
      valid: false,
      reason: "Verification code missing. Please refresh and try again.",
    };
  }

  const [encoded, providedSig] = token.split(".");
  if (!encoded || !providedSig) {
    return {
      valid: false,
      reason: "Invalid verification code. Please refresh and try again.",
    };
  }

  const expectedSig = sign(encoded);
  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");

  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return {
      valid: false,
      reason: "Verification code expired or invalid. Please solve the new code.",
    };
  }

  let parsed: ChallengePayload;
  try {
    parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as ChallengePayload;
  } catch {
    return {
      valid: false,
      reason: "Invalid verification data. Please refresh and try again.",
    };
  }

  if (
    typeof parsed.a !== "number" ||
    typeof parsed.b !== "number" ||
    typeof parsed.exp !== "number"
  ) {
    return {
      valid: false,
      reason: "Invalid verification code. Please refresh and try again.",
    };
  }

  if (Date.now() > parsed.exp) {
    return {
      valid: false,
      reason: "Verification code expired. Please solve the new code.",
    };
  }

  const numericAnswer = Number(userAnswer.trim());
  if (!Number.isFinite(numericAnswer) || numericAnswer !== parsed.a + parsed.b) {
    return {
      valid: false,
      reason: "Incorrect answer. Please solve the new verification code.",
    };
  }

  return { valid: true };
}
