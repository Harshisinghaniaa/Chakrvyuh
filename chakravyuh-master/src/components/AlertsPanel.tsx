"use client";

import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";

interface AlertItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
}

export function AlertsPanel({ alerts }: { alerts: AlertItem[] }) {
  return (
    <div className="rounded-xl border" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
      <div className="px-6 py-4 border-b flex items-center gap-2" style={{ borderColor: "#334155" }}>
        <ShieldAlert className="h-5 w-5" style={{ color: "#FF4D4D" }} />
        <h3 className="text-lg font-semibold" style={{ color: "#F7FAFC" }}>Quantum-Secured Alerts</h3>
      </div>
      <div className="p-4">
        <ul className="space-y-3">
          {alerts.map((alert, idx) => (
            <motion.li
              key={alert.id}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-lg p-3 border"
              style={{
                background: "linear-gradient(135deg, #2A3342, #202A3B)",
                borderColor: "#334155",
              }}
            >
              <div className="flex items-center justify-between">
                <p className="font-semibold" style={{ color: "#F7FAFC" }}>{alert.title}</p>
                <span className="text-xs" style={{ color: "#94A3B8" }}>{alert.timestamp}</span>
              </div>
              <p className="mt-1 text-sm" style={{ color: "#94A3B8" }}>{alert.description}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
} 