/**
 * Demo session handling without a database.
 * The session is a small JSON payload signed with HMAC-SHA256 and stored in an
 * httpOnly cookie. Uses Web Crypto so it runs in both route handlers and middleware.
 */
export const SESSION_COOKIE = "kova_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export type Session = { email: string; name: string; iat: number };

const encoder = new TextEncoder();

function secret() {
  return process.env.KOVA_SESSION_SECRET || "kova-demo-secret-change-me-before-launch";
}

function toBase64Url(bytes: Uint8Array) {
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function key() {
  return crypto.subtle.importKey("raw", encoder.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
}

export async function signSession(session: Session) {
  const payload = toBase64Url(encoder.encode(JSON.stringify(session)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await key(), encoder.encode(payload)));
  return `${payload}.${toBase64Url(sig)}`;
}

export async function verifySession(token: string | undefined): Promise<Session | null> {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(), fromBase64Url(sig), encoder.encode(payload));
    if (!ok) return null;
    const data = JSON.parse(new TextDecoder().decode(fromBase64Url(payload))) as Session;
    if (Date.now() / 1000 - data.iat > SESSION_MAX_AGE) return null;
    return data;
  } catch {
    return null;
  }
}
