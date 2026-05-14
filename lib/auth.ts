import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { sessionCookieName } from "@/lib/auth-constants";
import { getCurrentUserRecord } from "@/lib/db/repository";

export async function getSessionUser() {
  const cookieStore = await cookies();
  const session = cookieStore.get(sessionCookieName)?.value;
  if (!session) {
    return null;
  }

  return getCurrentUserRecord();
}

export async function requireSessionUser() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function signInDemoSession() {
  const user = await getCurrentUserRecord();
  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName, user?.id ?? "demo", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function signOutSession() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookieName);
}
