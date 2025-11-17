"use client";

import { createClient } from "./client";
import { useRouter } from "next/navigation";

export function useLogout() {
  const router = useRouter();

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth");
  }

  return { logout };
}
