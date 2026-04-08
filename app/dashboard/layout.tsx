import DashboardSidebar from "./dashboard-sidebar";
import DashboardTopbar from "./dashboard-topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <DashboardSidebar />

      <div className="lg:pl-[268px]">
        <DashboardTopbar />
        <main className="px-8 py-8 xl:px-9">{children}</main>
      </div>
    </div>
  );
}