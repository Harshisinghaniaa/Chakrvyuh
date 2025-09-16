"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { chartData } from "@/lib/data";

export function SuspiciousVsNormalChart() {
  return (
    <Card className="rounded-xl" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
      <CardHeader>
        <CardTitle style={{ color: "#F7FAFC" }}>Suspicious vs Normal Transactions</CardTitle>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData.suspiciousVsNormal}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip contentStyle={{ backgroundColor: "#0D1117", border: "1px solid #334155", color: "#F7FAFC" }} />
            <Bar dataKey="normal" fill="#4A90E2" radius={[6, 6, 0, 0]} />
            <Bar dataKey="suspicious" fill="#FF4D4D" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function FraudPatternsChart() {
  return (
    <Card className="rounded-xl" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
      <CardHeader>
        <CardTitle style={{ color: "#F7FAFC" }}>Fraud Patterns Over Time</CardTitle>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData.fraudPatterns}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />
            <Tooltip contentStyle={{ backgroundColor: "#0D1117", border: "1px solid #334155", color: "#F7FAFC" }} />
            <Line type="monotone" dataKey="phishing" stroke="#4A90E2" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="upi_mule" stroke="#1E3A8A" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="qr_spoof" stroke="#FF4D4D" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

const RISK_COLORS = ["#16A34A", "#4A90E2", "#1E3A8A", "#FF4D4D"];

export function RiskDistributionDonut() {
  return (
    <Card className="rounded-xl" style={{ backgroundColor: "#1E293B", borderColor: "#334155" }}>
      <CardHeader>
        <CardTitle style={{ color: "#F7FAFC" }}>Risk Distribution</CardTitle>
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData.riskDistribution}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
            >
              {chartData.riskDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={RISK_COLORS[index % RISK_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: "#0D1117", border: "1px solid #334155", color: "#F7FAFC" }} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
} 