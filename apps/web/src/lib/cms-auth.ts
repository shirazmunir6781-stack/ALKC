export const CMS_SESSION_COOKIE = "alkc_cms_session";
export const CMS_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

/** Runtime env read — avoids Next.js build-time inlining of missing secrets. */
function readEnv(name: string) {
  const value = process.env[name];
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  // Railway/UI sometimes stores values wrapped in quotes
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function getCmsPassword() {
  return readEnv("CMS_PASSWORD");
}

function getSessionSecret() {
  const password = getCmsPassword();
  if (!password) return null;
  return readEnv("CMS_SESSION_SECRET") || `alkc-cms:${password}`;
}

function toBase64Url(bytes: ArrayBuffer | Uint8Array) {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let binary = "";
  for (const byte of view) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function hmacSign(payload: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
}

export function isCmsPasswordConfigured() {
  return Boolean(getCmsPassword());
}

export function passwordsMatch(provided: string, expected: string) {
  const a = new TextEncoder().encode(provided);
  const b = new TextEncoder().encode(expected);
  if (a.length !== b.length) return false;

  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function createCmsSessionToken() {
  const secret = getSessionSecret();
  if (!secret) return null;

  const expiresAt = Math.floor(Date.now() / 1000) + CMS_SESSION_MAX_AGE_SECONDS;
  const payload = `cms:${expiresAt}`;
  const signature = toBase64Url(await hmacSign(payload, secret));
  return `${expiresAt}.${signature}`;
}

export async function verifyCmsSessionToken(token: string | undefined | null) {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;

  const [expiresAtRaw, signature] = token.split(".");
  const expiresAt = Number(expiresAtRaw);
  if (!expiresAtRaw || !signature || !Number.isFinite(expiresAt)) return false;
  if (expiresAt * 1000 < Date.now()) return false;

  const payload = `cms:${expiresAt}`;
  const expected = toBase64Url(await hmacSign(payload, secret));
  const expectedBytes = fromBase64Url(expected);
  const actualBytes = fromBase64Url(signature);
  if (expectedBytes.length !== actualBytes.length) return false;

  let diff = 0;
  for (let i = 0; i < expectedBytes.length; i += 1) diff |= expectedBytes[i] ^ actualBytes[i];
  return diff === 0;
}

export async function isCmsAuthenticated(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${CMS_SESSION_COOKIE}=([^;]+)`));
  const token = match?.[1] ? decodeURIComponent(match[1]) : null;
  return verifyCmsSessionToken(token);
}

export function cmsSessionCookieOptions(token: string) {
  return {
    name: CMS_SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: CMS_SESSION_MAX_AGE_SECONDS,
  };
}
