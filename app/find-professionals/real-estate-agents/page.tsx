import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import { Users } from "lucide-react";

export default function RealEstateAgentsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA] min-h-screen">
        <section className="px-[140px] py-[50px]">
          <div className="mx-auto max-w-[1680px]">
            {/* HEADER */}
            <div className="mb-[28px] flex items-center gap-[12px]">
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[16px] bg-[#2E7D32] text-white">
                <Users size={22} />
              </div>

              <div>
                <h1 className="text-[36px] font-bold text-[#0F2340]">
                  Real Estate Agents
                </h1>

                <p className="text-[16px] text-[#4B5563]">
                  78 verified agents ready to help
                </p>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-[40px] py-[60px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
              <div className="flex justify-center text-center">
                <p className="text-[17px] text-[#4B5563]">
                  Agent directory coming soon...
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