"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const handleCallback = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) {
        router.replace("/login?confirmed=true");
      } else {
        router.replace("/login");
      }
    };

    handleCallback();
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F9FA] px-6">
      <div className="w-full max-w-md rounded-[28px] bg-white p-8 text-center shadow-[0_20px_60px_rgba(15,35,64,0.12)]">
        <h1 className="text-3xl font-semibold text-[#1B365D]">
          Confirming your email...
        </h1>
        <p className="mt-4 text-gray-500">
          Please wait while we verify your account.
        </p>
      </div>
    </main>
  );
}