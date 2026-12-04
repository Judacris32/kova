import { NextResponse } from "next/server";
import { DEMO_ACCOUNT } from "@/lib/accounts";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession } from "@/lib/session";

type Body = { email?: string; password?: string; name?: string; local?: boolean; remember?: boolean };

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Body;
  const email = (body.email || "").trim().toLowerCase();
  if (!isEmail(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });

  let name: string | null = null;
  if (email === DEMO_ACCOUNT.email) {
    if (body.password !== DEMO_ACCOUNT.password) {
      return NextResponse.json({ error: "That email and password don’t match." }, { status: 401 });
    }
    name = DEMO_ACCOUNT.name;
  } else if (body.local && body.name?.trim()) {
    // Accounts made on the sign-up page are checked in the browser that created them.
    name = body.name.trim().slice(0, 60);
  } else {
    return NextResponse.json({ error: "That email and password don’t match." }, { status: 401 });
  }

  const token = await signSession({ email, name, iat: Math.floor(Date.now() / 1000) });
  const res = NextResponse.json({ ok: true, name });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    ...(body.remember === false ? {} : { maxAge: SESSION_MAX_AGE }),
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
