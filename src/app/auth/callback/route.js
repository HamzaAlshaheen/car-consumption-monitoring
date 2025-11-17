
// app/auth/callback/route.js
import { NextResponse } from "next/server"
import { createClientForServer } from "../../../../utils/supabase/server"

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")

  let next = searchParams.get("next") ?? "/"
  if (!next.startsWith("/")) next = "/"

  if (code) {
    const supabase = await createClientForServer()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}