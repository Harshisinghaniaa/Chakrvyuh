import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { TransactionTrendsChart, ModelAccuracyChart } from "@/components/ChartCard";
import { SuspiciousVsNormalChart, FraudPatternsChart, RiskDistributionDonut } from "@/components/ChartsExtra";
import { AlertsPanel } from "@/components/AlertsPanel";
import { TransactionsTable } from "@/components/TransactionsTable";
import { quantumAlerts } from "@/lib/data";
import { Activity, AlertTriangle, Shield, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  return (
    <>
      <Header 
        title="Trinetra — AI-Powered Fraud Detection"
        subtitle="Quantum-secured alerts and real-time monitoring of UPI transaction security"
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-xl" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium" style={{ color: "#F7FAFC" }}>Total Transactions</CardTitle>
            <Activity className="h-4 w-4" style={{ color: "#4A90E2" }} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" style={{ color: "#F7FAFC" }}>127,543</div>
            <p className="text-xs" style={{ color: "#94A3B8" }}>+12.3% from last week</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium" style={{ color: "#F7FAFC" }}>Suspicious Transactions</CardTitle>
            <AlertTriangle className="h-4 w-4" style={{ color: "#FF4D4D" }} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" style={{ color: "#F7FAFC" }}>1,247</div>
            <p className="text-xs" style={{ color: "#94A3B8" }}>+8.2% from last week</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium" style={{ color: "#F7FAFC" }}>Risk Score</CardTitle>
            <Shield className="h-4 w-4" style={{ color: "#1E3A8A" }} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" style={{ color: "#F7FAFC" }}>72.4</div>
            <p className="text-xs" style={{ color: "#94A3B8" }}>Avg. last 24h</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium" style={{ color: "#F7FAFC" }}>Alerts Sent</CardTitle>
            <TrendingUp className="h-4 w-4" style={{ color: "#4A90E2" }} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" style={{ color: "#F7FAFC" }}>3,209</div>
            <p className="text-xs" style={{ color: "#94A3B8" }}>Quantum channel</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
            <TransactionTrendsChart />
        </div>
        <div className="lg:col-span-3">
            <ModelAccuracyChart />
        </div>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {/* Extra Charts */}
          {/* Suspicious vs Normal and Fraud Patterns */}
          <div className="grid gap-4 md:grid-cols-2">
            <SuspiciousVsNormalChart />
            <FraudPatternsChart />
          </div>
        </div>
        <div>
          {/* Alerts Panel */}
          <AlertsPanel alerts={quantumAlerts} />
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          {/* Transactions Table */}
          <TransactionsTable />
        </div>
        <div>
          {/* Risk Distribution Donut */}
          <RiskDistributionDonut />
        </div>
      </div>
    </>
  );
}