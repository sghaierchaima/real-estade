"use client";

import Link from "next/link";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const confirmed = searchParams.get("confirmed");
    if (confirmed === "true") {
      alert("Email confirmed successfully. You can now sign in.");
    }
  }, [searchParams]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    if (!data.user.email_confirmed_at) {
      alert("Please confirm your email first.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#0F2340]">
      <Navbar />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#1B365D] to-[#0F2340] py-16 lg:py-24">
        <div className="absolute inset-0 opacity-20">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        <div className="container-page relative">
          <div className="mx-auto max-w-md rounded-[28px] bg-white p-8 shadow-[0_20px_60px_rgba(15,35,64,0.18)]">
            <div className="mb-10 flex items-start gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-md bg-[#F8F9FA]">
                <img
                  src="/images/pfelogo.png"
                  alt="Logo"
                  className="h-16 w-auto object-contain"
                />
              </div>

              <div className="flex-1">
                <h1 className="text-5xl font-bold leading-[0.95] text-[#1B365D]">
                  Welcome
                  <br />
                  Back
                </h1>

                <p className="mt-3 text-[17px] text-gray-500">
                  Sign in to your account
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#DADADA] bg-[#F6F4EC] px-5 py-3 text-[15px] font-medium text-gray-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#67D48A]" />
                  Secure Login
                </div>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-7">
              <div>
                <label className="mb-3 block text-[18px] font-medium text-[#1B365D]">
                  Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-14 w-full rounded-2xl border border-[#E5E7EB] bg-white pl-12 pr-4 text-[17px] text-gray-900 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                  />
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-[18px] font-medium text-[#1B365D]">
                    Password
                  </label>

                  <Link
                    href="/forgot-password"
                    className="text-[16px] font-medium text-[#1B365D] transition hover:text-[#0F2340]"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-14 w-full rounded-2xl border border-[#E5E7EB] bg-white pl-12 pr-12 text-[17px] text-gray-900 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                    placeholder="Enter your password"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-[#1B365D]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="h-14 w-full rounded-2xl bg-[#1B365D] text-[20px] font-semibold text-white transition hover:bg-[#0F2340] disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-sm text-gray-400">or</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <button
              type="button"
              className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white text-[18px] font-medium text-[#0F2340] transition hover:bg-gray-50"
            >
              <img
                src="/images/google.png"
                alt="Google"
                className="h-5 w-5 object-contain"
              />
              Continue with Google
            </button>

            <div className="mt-10 text-center">
              <p className="text-[17px] text-gray-500">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-[#1B365D] transition hover:text-[#0F2340]"
                >
                  Create free account
                </Link>
              </p>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl bg-[#F8F9FA] p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#2E7D32]" />
              <p className="text-sm leading-6 text-gray-600">
                Your login is encrypted and protected. We never share your data
                with professionals unless you request an introduction.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}