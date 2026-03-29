import DashboardSidebar from "../dashboard/dashboard-sidebar";
import DashboardHeader from "../dashboard/dashboard-header";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0F2340]">
      <div className="flex">
        <DashboardSidebar />
        <div className="min-h-screen flex-1">
          <DashboardHeader />
          <main className="p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}