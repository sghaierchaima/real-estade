"use client";

import Link from "next/link";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, User } from "lucide-react";
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

 const handleRegister = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: "http://localhost:3000/auth/callback",
      data: {
        full_name: fullName,
      },
    },
  });

  if (error) {
    alert(error.message);
    setLoading(false);
    return;
  }

  // Cas fréquent : email déjà existant ou signup non confirmé comme on croit
  if (!data.user) {
    alert("Unable to create account. Please try again.");
    setLoading(false);
    return;
  }

  alert("If this email is new, a confirmation email has been sent.");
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
            
            {/* HEADER */}
            <div className="mb-10 flex items-start gap-5">
              <div className="flex h-28 w-28 items-center justify-center rounded-md bg-[#F8F9FA]">
                <img src="/images/pfelogo.png" className="h-16" />
              </div>

              <div className="flex-1">
                <h1 className="text-5xl font-bold leading-[0.95] text-[#1B365D]">
                  Create<br />Account
                </h1>

                <p className="mt-3 text-[17px] text-gray-500">
                  Start your Portugal property journey
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#DADADA] bg-[#F6F4EC] px-5 py-3 text-[15px]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#67D48A]" />
                  Free Forever
                </div>
              </div>
            </div>

            {/* FORM */}
            <form onSubmit={handleRegister} className="space-y-6">
              
              {/* NAME */}
              <div>
                <label className="mb-3 block text-[18px] font-medium text-[#1B365D]">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-14 w-full rounded-2xl border pl-12 pr-4"
                    placeholder="Your full name"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-3 block text-[18px] font-medium text-[#1B365D]">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-14 w-full rounded-2xl border pl-12 pr-4"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-3 block text-[18px] font-medium text-[#1B365D]">
                  Password
                </label>

                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-14 w-full rounded-2xl border pl-12 pr-12"
                    placeholder="Create a password"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="h-14 w-full rounded-2xl bg-[#1B365D] text-white text-[20px] font-semibold"
              >
                {loading ? "Creating..." : "Create Account"}
              </button>
            </form>

            {/* LOGIN LINK */}
            <div className="mt-10 text-center">
              <p>
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-[#1B365D]">
                  Sign in
                </Link>
              </p>
            </div>

            {/* INFO */}
            <div className="mt-8 flex gap-3 rounded-2xl bg-[#F8F9FA] p-4">
              <ShieldCheck className="text-green-600" />
              <p className="text-sm text-gray-600">
                You can sign up with Google or email and password.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}