"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, AlertTriangle, LineChart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/nav"; // Import the centralized nav items

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden md:block w-72 border-r" style={{ backgroundColor: "#0A2540", borderColor: "#334155" }}>
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-6" style={{ borderColor: "#334155" }}>
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="h-6 w-6" style={{ color: "#4A90E2" }} />
            <span className="" style={{ color: "#F7FAFC" }}>Trinetra</span>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          <nav className="grid items-start px-4 text-sm font-medium">
            <p className="px-2 py-2 text-xs uppercase" style={{ color: "#94A3B8" }}>Navigation</p>
            {/* Map over the imported nav items */}
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 transition-all",
                  pathname === item.href
                    ? ""
                    : "hover:bg-white/5"
                )}
                style={
                  pathname === item.href
                    ? { backgroundColor: "#1E3A8A", color: "#F7FAFC", border: "1px solid #334155" }
                    : { color: "#94A3B8" }
                }
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 px-4">
             <p className="px-2 py-2 text-xs uppercase" style={{ color: "#94A3B8" }}>Quick Stats</p>
             <Card className="mt-2 rounded-xl" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
                <CardHeader className="p-2 pt-0 md:p-4 flex-row items-center justify-between">
                    <CardTitle className="text-sm font-medium" style={{ color: "#F7FAFC" }}>Critical Alerts</CardTitle>
                    <AlertTriangle className="h-4 w-4" style={{ color: "#FF4D4D" }} />
                </CardHeader>
                <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                    <div className="text-2xl font-bold" style={{ color: "#FF4D4D" }}>24</div>
                </CardContent>
             </Card>
             <Card className="mt-4 rounded-xl" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
                <CardHeader className="p-2 pt-0 md:p-4 flex-row items-center justify-between">
                    <CardTitle className="text-sm font-medium" style={{ color: "#F7FAFC" }}>Active Cases</CardTitle>
                    <LineChart className="h-4 w-4" style={{ color: "#4A90E2" }} />
                </CardHeader>
                <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                    <div className="text-2xl font-bold" style={{ color: "#F7FAFC" }}>1,287</div>
                </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </div>
  );
}