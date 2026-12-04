import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySession } from "./session";

/** Reads the signed session cookie in a server component. */
export async function getSession() {
  return verifySession(cookies().get(SESSION_COOKIE)?.value);
}
