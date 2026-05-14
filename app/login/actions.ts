"use server";

import { redirect } from "next/navigation";

import { signInDemoSession, signOutSession } from "@/lib/auth";

export async function signInAction(formData: FormData) {
  await signInDemoSession();
  const next = formData.get("next");
  redirect(typeof next === "string" && next ? next : "/dashboard");
}

export async function signOutAction() {
  await signOutSession();
  redirect("/login");
}
