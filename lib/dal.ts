import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export const verifySession = cache(async () => {
  const session = await getSession();
  if (!session?.admin) {
    redirect("/admin/login");
  }
  return session;
});

export const isAuthenticated = cache(async () => {
  const session = await getSession();
  return Boolean(session?.admin);
});
