"use client";

import Link from "next/link";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
  BriefcaseBusiness,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { supabase } from "../lib/supabase";

type UserRole = "buyer" | "professional";
type ProfessionalType = "Mortgage Broker" | "Real Estate Agent" | "Lawyer" | "";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("buyer");
  const [professionalType, setProfessionalType] = useState<ProfessionalType>("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail || !password) {
      alert("Please fill in all fields.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters.");
      setLoading(false);
      return;
    }

    if (role === "professional" && !professionalType) {
      alert("Please choose a professional type.");
      setLoading(false);
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        emailRedirectTo: "http://localhost:3000/auth/callback",
        data: {
          full_name: cleanName,
          role,
          professional_type: role === "professional" ? professionalType : null,
        },
      },
    });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    if (!data.user) {
      alert("Unable to create account. Please try again.");
      setLoading(false);
      return;
    }

    alert("If this email is new, a confirmation email has been sent.");

    setFullName("");
    setEmail("");
    setPassword("");
    setRole("buyer");
    setProfessionalType("");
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
              <div className="flex h-28 w-28 items-center justify-center rounded-md bg-[#F8F9FA]">
                <img
                  src="/images/pfelogo.png"
                  alt="Logo"
                  className="h-16 w-auto object-contain"
                />
              </div>

              <div className="flex-1">
                <h1 className="text-5xl font-bold leading-[0.95] text-[#1B365D]">
                  Create
                  <br />
                  Account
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

            <form onSubmit={handleRegister} className="space-y-6">
              <div>
                <label className="mb-3 block text-[18px] font-medium text-[#1B365D]">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-14 w-full rounded-2xl border border-[#E5E7EB] pl-12 pr-4 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                    placeholder="Your full name"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-[18px] font-medium text-[#1B365D]">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-14 w-full rounded-2xl border border-[#E5E7EB] pl-12 pr-4 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-[18px] font-medium text-[#1B365D]">
                  Role
                </label>
                <div className="relative">
                  <BriefcaseBusiness className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <select
                    value={role}
                    onChange={(e) => {
                      const newRole = e.target.value as UserRole;
                      setRole(newRole);

                      if (newRole !== "professional") {
                        setProfessionalType("");
                      }
                    }}
                    className="h-14 w-full appearance-none rounded-2xl border border-[#E5E7EB] bg-white pl-12 pr-12 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                  >
                    <option value="buyer">Buyer</option>
                    <option value="professional">Professional</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              {role === "professional" && (
                <div>
                  <label className="mb-3 block text-[18px] font-medium text-[#1B365D]">
                    Professional Type
                  </label>
                  <div className="relative">
                    <BriefcaseBusiness className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select
                      value={professionalType}
                      onChange={(e) =>
                        setProfessionalType(e.target.value as ProfessionalType)
                      }
                      className="h-14 w-full appearance-none rounded-2xl border border-[#E5E7EB] bg-white pl-12 pr-12 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                    >
                      <option value="">Choose your specialty</option>
                      <option value="Mortgage Broker">Mortgage Broker</option>
                      <option value="Real Estate Agent">Real Estate Agent</option>
                      <option value="Lawyer">Lawyer</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>
              )}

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
                    className="h-14 w-full rounded-2xl border border-[#E5E7EB] pl-12 pr-12 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                    placeholder="Create a password"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="h-14 w-full rounded-2xl bg-[#1B365D] text-[20px] font-semibold text-white transition hover:bg-[#0F2340] disabled:opacity-60"
              >
                {loading ? "Creating..." : "Create Account"}
              </button>
            </form>

            <div className="mt-10 text-center">
              <p>
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-[#1B365D]">
                  Sign in
                </Link>
              </p>
            </div>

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