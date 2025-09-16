import { Sidebar } from "@/components/Sidebar";
import { MobileSidebar } from "@/components/MobileSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      {/* THE FIX IS HERE: We added `min-w-0` to this div.
        This allows the flex container to shrink, enabling overflow scrolling on its children.
      */}
      <div className="flex flex-col flex-1 min-w-0">
        <header className="flex h-14 items-center gap-4 border-b px-6 md:hidden" style={{ background: "linear-gradient(135deg, #0A2540, #1E3A8A, #4A90E2)", borderColor: "#334155" }}>
          <MobileSidebar />
          <div className="flex-1">
            <span className="font-semibold" style={{ color: "#F7FAFC" }}>Trinetra</span>
          </div>
        </header>
        <main className="flex-1 p-6 sm:p-8" style={{ backgroundColor: "#0D1117" }}>
          {children}
        </main>
      </div>
    </div>
  );
}