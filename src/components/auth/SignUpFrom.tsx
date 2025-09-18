"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FcGoogle } from "react-icons/fc";

export function SignUpForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const router = useRouter();

  // ---- REGISTER DENGAN EMAIL ----
const handleSignUpEmail = async (e: React.FormEvent) => {
  e.preventDefault();
  const supabase = createClient();
  setIsLoading(true);
  setError(null);

  try {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { nama },
        emailRedirectTo: `${window.location.origin}/auth/profile`, // setelah klik email verifikasi
      },
    });

    if (error) throw error;

    // Langsung redirect ke halaman Verifikasi Email
    router.push("/auth/verify-email");
  } catch (error: unknown) {
    setError(error instanceof Error ? error.message : "Terjadi kesalahan");
  } finally {
    setIsLoading(false);
  }
};


  // ---- REGISTER DENGAN GOOGLE ----
  const handleSignUpGoogle = async () => {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/profile`,
      },
    });
    if (error) setError(error.message);
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl">Daftar</CardTitle>
          <CardDescription>Buat akun baru dengan email atau Google</CardDescription>
        </CardHeader>
        <CardContent>
          {emailSent ? (
            <p className="text-center text-green-600">
              Email verifikasi telah dikirim ke {email}. Silakan cek inbox/spam dan klik tautan untuk mengaktifkan akun.
            </p>
          ) : (
            <>
              <form onSubmit={handleSignUpEmail}>
                <div className="flex flex-col gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="nama">Nama Lengkap</Label>
                    <Input
                      id="nama"
                      type="text"
                      placeholder="Nama kamu"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="m@example.com"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  {error && <p className="text-sm text-red-500">{error}</p>}
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Mendaftar..." : "Daftar dengan Email"}
                  </Button>
                </div>
              </form>

              {/* Divider */}
              <div className="flex items-center my-4">
                <div className="flex-grow border-t" />
                <span className="mx-2 text-muted-foreground text-sm">atau</span>
                <div className="flex-grow border-t" />
              </div>

              {/* Google Sign Up */}
              <Button
                type="button"
                variant="outline"
                className="w-full flex items-center gap-2"
                onClick={handleSignUpGoogle}
              >
                <FcGoogle className="h-5 w-5" />
                Daftar dengan Google
              </Button>

              <div className="mt-4 text-center text-sm">
                Sudah punya akun?{" "}
                <Link href="/auth/login" className="underline underline-offset-4">
                  Login
                </Link>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
