"use client";

import Link from "next/link";
import { ArrowLeft, Home, ShieldAlert, SearchX } from "lucide-react";

export default function AccessDeniedPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F8F9FA] text-[#0F2340]">
      {/* background */}
      <div className="absolute inset-0">
        <div className="absolute left-[-120px] top-[-120px] h-[280px] w-[280px] rounded-full bg-[#1B365D]/10 blur-3xl" />
        <div className="absolute bottom-[-100px] right-[-80px] h-[260px] w-[260px] rounded-full bg-red-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(27,54,93,0.05)_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">
        <div className="grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
          
          {/* LEFT VISUAL */}
          <div className="relative flex items-center justify-center">
            <div className="relative flex h-[420px] w-full max-w-[520px] items-center justify-center">
              
              {/* shadow */}
              <div className="absolute inset-x-10 bottom-8 h-10 rounded-full bg-red-500/10 blur-2xl" />

              {/* BIG 404 */}
              <div className="absolute left-1/2 top-6 -translate-x-1/2 text-[150px] font-black leading-none tracking-[-0.08em] text-red-500/10 md:text-[200px]">
                403
              </div>

              {/* CARD */}
              <div className="relative mt-14 flex h-[260px] w-[260px] items-center justify-center rounded-[36px] border border-[#E4E7EC] bg-white shadow-[0_20px_50px_rgba(16,24,40,0.10)]">
                
                {/* ICON BADGE */}
                <div className="absolute -right-5 -top-5 flex h-16 w-16 items-center justify-center rounded-[20px] bg-red-500 text-white shadow-lg">
                  <ShieldAlert className="h-8 w-8" />
                </div>

                <div className="text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-500">
                    <SearchX className="h-10 w-10" />
                  </div>

                  <p className="mt-5 text-lg font-semibold text-[#0B2C5F]">
                    Access Restricted
                  </p>

                  <p className="mt-2 px-6 text-sm leading-6 text-[#667085]">
                    You don’t have permission to view this page.
                  </p>
                </div>
              </div>

              {/* decorative dots */}
              <div className="absolute left-6 top-24 h-5 w-5 rounded-full bg-red-500" />
              <div className="absolute right-10 bottom-20 h-4 w-4 rounded-full bg-[#1B365D]" />
              <div className="absolute left-10 bottom-24 h-3 w-3 rounded-full bg-red-400/60" />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="max-w-xl">
            
            <div className="inline-flex items-center rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
              Unauthorized Access
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-[-0.04em] text-[#0B2C5F] md:text-6xl">
              Access Denied
            </h1>

            <p className="mt-5 text-[17px] leading-8 text-[#667085]">
              Sorry, you don’t have permission to access this section. This page is restricted to authorized users only.
            </p>

            <div className="mt-8 rounded-[24px] border border-red-100 bg-red-50/50 p-5">
              <p className="text-[15px] leading-7 text-red-700">
                If you believe this is a mistake, please contact the administrator or log in with a different account.
              </p>
            </div>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              
              <Link
                href="/dashboard"
                className="inline-flex h-[54px] items-center justify-center gap-2 rounded-[18px] bg-[#1B365D] px-7 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(27,54,93,0.20)] transition hover:bg-[#0F2340]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Link>

              <Link
                href="/"
                className="inline-flex h-[54px] items-center justify-center gap-2 rounded-[18px] border border-[#D0D5DD] bg-white px-7 text-sm font-semibold text-[#1B365D] transition hover:bg-[#F9FAFB]"
              >
                <Home className="h-4 w-4" />
                Go to Home
              </Link>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}