import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    supabaseAccessToken?: string;
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      role?: string;
    };
  }

  interface User {
    id: string;
    role?: string;
  }
}
