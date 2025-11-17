import { createClientForServer } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function Page() {
  const supabase = createClientForServer();
  const { data: { user } } = await supabase.auth.getUser();

  
  if (!user) {
    redirect("/auth");
  }
}
