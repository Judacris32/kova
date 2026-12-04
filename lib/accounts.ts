/** The one account everyone can use to explore Kova. */
export const DEMO_ACCOUNT = {
  email: "demo@kova.app",
  password: "kova1234",
  name: "Maya Collins",
};

const LOCAL_KEY = "kova-local-accounts";

type LocalAccount = { name: string; email: string; passwordHash: string };

export async function hashPassword(password: string) {
  const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password)));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function readLocal(): LocalAccount[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]") as LocalAccount[];
  } catch {
    return [];
  }
}

/** Accounts made on the sign-up page live only in this browser. */
export async function saveLocalAccount(name: string, email: string, password: string) {
  const list = readLocal().filter((a) => a.email !== email.toLowerCase());
  list.push({ name, email: email.toLowerCase(), passwordHash: await hashPassword(password) });
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable: the session cookie still works for this visit */
  }
}

export async function findLocalAccount(email: string, password: string) {
  const hash = await hashPassword(password);
  return readLocal().find((a) => a.email === email.toLowerCase() && a.passwordHash === hash) ?? null;
}

export function localAccountExists(email: string) {
  return readLocal().some((a) => a.email === email.toLowerCase());
}
