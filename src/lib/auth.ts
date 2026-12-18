import crypto from "crypto";
import { cookies } from "next/headers";

const IS_PROD = process.env.NODE_ENV === "production";

// Development-only fallbacks. In production these are NEVER used: the credentials
// must be provided through environment variables, otherwise admin login is disabled.
const DEV_USERNAME = "admin";
const DEV_PASSWORD = "admin123";
const DEV_SECRET = "dr-omar-secret-cms-key-2026";

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || (IS_PROD ? "" : DEV_USERNAME);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || (IS_PROD ? "" : DEV_PASSWORD);
const AUTH_SECRET = process.env.AUTH_SECRET || (IS_PROD ? "" : DEV_SECRET);
const COOKIE_NAME = "dr_omar_admin_session";

/**
 * Returns a human readable reason if the admin login must stay disabled, else null.
 * In production the well-known default credentials/secret are rejected because they
 * are public (they appear in the repository and the example env file).
 */
export function getAuthConfigProblem(): string | null {
  if (!IS_PROD) return null;
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !AUTH_SECRET) {
    return "Admin login is disabled: set ADMIN_USERNAME, ADMIN_PASSWORD and AUTH_SECRET in the server environment variables.";
  }
  if (ADMIN_PASSWORD === DEV_PASSWORD || AUTH_SECRET === DEV_SECRET) {
    return "Admin login is disabled: the default password/secret must be changed. Set a strong ADMIN_PASSWORD and a long random AUTH_SECRET in the server environment variables.";
  }
  if (AUTH_SECRET.length < 24) {
    return "Admin login is disabled: AUTH_SECRET must be at least 24 characters long.";
  }
  return null;
}

function safeEqual(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function checkCredentials(user: string, pass: string): boolean {
  if (getAuthConfigProblem()) return false;
  // Evaluate both so timing does not reveal which field was wrong
  const userOk = safeEqual(user, ADMIN_USERNAME);
  const passOk = safeEqual(pass, ADMIN_PASSWORD);
  return userOk && passOk;
}

export function signToken(username: string): string {
  const timestamp = Date.now();
  const payload = `${username}:${timestamp}`;
  const hmac = crypto.createHmac("sha256", AUTH_SECRET);
  hmac.update(payload);
  const signature = hmac.digest("hex");
  return `${Buffer.from(payload).toString("base64")}.${signature}`;
}

export function verifyToken(token: string): boolean {
  try {
    if (getAuthConfigProblem()) return false;

    const [encodedPayload, signature] = token.split(".");
    if (!encodedPayload || !signature) return false;

    const payload = Buffer.from(encodedPayload, "base64").toString("utf-8");
    const [username, timestampStr] = payload.split(":");
    if (!username || !timestampStr) return false;

    // Check expiration (7 days)
    const timestamp = parseInt(timestampStr, 10);
    const maxAge = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - timestamp > maxAge) return false;

    // Verify signature
    const hmac = crypto.createHmac("sha256", AUTH_SECRET);
    hmac.update(payload);
    const expectedSig = hmac.digest("hex");
    const a = Buffer.from(signature);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export async function getAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyToken(token);
}

// ---------------------------------------------------------------------------
// Basic brute-force protection for the login endpoint (per server instance)
// ---------------------------------------------------------------------------
const MAX_FAILED_ATTEMPTS = 8;
const LOCK_WINDOW_MS = 15 * 60 * 1000;
const failedAttempts = new Map<string, { count: number; first: number }>();

export function isLoginLocked(key: string): boolean {
  const entry = failedAttempts.get(key);
  if (!entry) return false;
  if (Date.now() - entry.first > LOCK_WINDOW_MS) {
    failedAttempts.delete(key);
    return false;
  }
  return entry.count >= MAX_FAILED_ATTEMPTS;
}

export function recordFailedLogin(key: string): void {
  const entry = failedAttempts.get(key);
  if (!entry || Date.now() - entry.first > LOCK_WINDOW_MS) {
    failedAttempts.set(key, { count: 1, first: Date.now() });
  } else {
    entry.count += 1;
  }
}

export function clearFailedLogins(key: string): void {
  failedAttempts.delete(key);
}

export { COOKIE_NAME, ADMIN_USERNAME };
