import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AuthCallbackPage({
  searchParams,
}: {
  searchParams: { code?: string };
}) {
  const code = searchParams?.code;

  if (!code) {
    return <p>Invalid login attempt. No code provided.</p>;
  }

 const supabase = await createClient();
const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    console.error("Auth callback error:", error.message);
    return <p>Login failed: {error.message}</p>;
  }
  redirect("/dashboard");
}
