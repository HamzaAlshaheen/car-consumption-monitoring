"use server"

import { createClientForServer } from "./server"
import { redirect } from "next/navigation"

const signInWith = (provider) => async () => {
  const supabase = await createClientForServer()
  const auth_callback_url = `${process.env.SITE_URL}/auth/callback`

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: auth_callback_url,
    },
  })

  if (error) {
    console.error("OAuth sign-in error:", error)
    return
  }

  if (data?.url) {
    redirect(data.url) 
  }
}

export const signInWithGoogle = signInWith("google")