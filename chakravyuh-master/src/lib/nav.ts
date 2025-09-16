import {
  LayoutDashboard,
  BarChart3,
  Clock,
  FileText,
  Settings,
} from "lucide-react";

export const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/transactions", label: "Transaction Monitor", icon: BarChart3 },
  { href: "/dashboard/timeline", label: "Fraud Timeline", icon: Clock },
  { href: "/dashboard/reports", label: "Reports & Complaints", icon: FileText },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];