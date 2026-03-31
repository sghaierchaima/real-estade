import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import { Shield } from "lucide-react";

export default function TrueCostCalculatorPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA] min-h-screen">
        <section className="px-[140px] py-[56px]">
          <div className="mx-auto max-w-[1680px]">

            {/* HERO */}
            <div className="mb-[34px] flex items-center gap-[14px]">
              
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-[15px] bg-[#D32F2F] text-white">
                <Shield size={22} strokeWidth={2.2} />
              </div>

              <div>
                <h1 className="text-[42px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0F2340]">
                  True Cost Calculator
                </h1>

                <p className="mt-[6px] text-[17px] text-[#4B5563]">
                  Calculate all costs: taxes, fees, and hidden expenses
                </p>
              </div>
            </div>

            {/* MAIN CARD */}
            <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-[40px] py-[64px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
              
              <div className="flex min-h-[160px] flex-col items-center justify-center text-center">
                
                <h2 className="mb-[36px] text-[26px] font-semibold tracking-[-0.02em] text-[#0F2340]">
                  True Cost Calculator
                </h2>

                <p className="text-[17px] text-[#4B5563]">
                  Full implementation coming soon...
                </p>

              </div>

            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}