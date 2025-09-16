"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { transactions } from "@/lib/data";
import { motion } from "framer-motion";

export function TransactionsTable() {
  return (
    <div className="rounded-xl border" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
      <div className="px-6 py-4 border-b" style={{ borderColor: "#334155" }}>
        <h3 className="text-lg font-semibold" style={{ color: "#F7FAFC" }}>Recent Transactions</h3>
        <p className="text-sm" style={{ color: "#94A3B8" }}>Live stream of UPI transactions with risk annotations</p>
      </div>
      <div className="px-2 sm:px-4 py-4">
        <Table className="text-sm">
          <TableHeader>
            <TableRow className="uppercase text-xs" style={{ color: "#94A3B8" }}>
              <TableHead className="text-xs" style={{ color: "#94A3B8" }}>User</TableHead>
              <TableHead className="text-xs" style={{ color: "#94A3B8" }}>Amount</TableHead>
              <TableHead className="text-xs" style={{ color: "#94A3B8" }}>Location</TableHead>
              <TableHead className="text-xs" style={{ color: "#94A3B8" }}>Suspicion Score</TableHead>
              <TableHead className="text-xs" style={{ color: "#94A3B8" }}>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((txn, index) => {
              const riskColor = txn.riskScore >= 80 ? "#FF4D4D" : txn.riskScore >= 50 ? "#F59E0B" : "#16A34A";
              const statusColor = txn.status === "Flagged" ? "#FF4D4D" : txn.status === "Under Review" ? "#4A90E2" : "#16A34A";
              return (
                <motion.tr
                  key={txn.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="border-b transition"
                  style={{ borderColor: "#334155" }}
                >
                  <TableCell className="font-medium" style={{ color: "#F7FAFC" }}>{txn.userId}</TableCell>
                  <TableCell style={{ color: "#F7FAFC" }}>₹{txn.amount.toLocaleString()}</TableCell>
                  <TableCell style={{ color: "#F7FAFC" }}>{txn.location}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 rounded-full overflow-hidden" style={{ backgroundColor: "#334155" }}>
                        <div
                          className="h-2 rounded-full"
                          style={{ width: `${txn.riskScore}%`, backgroundColor: riskColor }}
                        />
                      </div>
                      <span className="tabular-nums" style={{ color: "#F7FAFC" }}>{txn.riskScore}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span
                      className="px-2.5 py-1 rounded-md text-xs font-semibold"
                      style={{ backgroundColor: `${statusColor}20`, color: statusColor, border: `1px solid ${statusColor}40` }}
                    >
                      {txn.status}
                    </span>
                  </TableCell>
                </motion.tr>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
} 