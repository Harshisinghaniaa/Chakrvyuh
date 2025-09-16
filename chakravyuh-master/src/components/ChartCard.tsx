"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { chartData } from "@/lib/data";

export function TransactionTrendsChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Transaction & Fraud Trends</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData.trends}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="transactions" stackId="1" stroke="#38bdf8" fill="#38bdf8" />
                        <Area type="monotone" dataKey="fraud" stackId="1" stroke="#f43f5e" fill="#f43f5e" />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

export function ModelAccuracyChart() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Model Accuracy Trends</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData.accuracy}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis domain={[90, 100]} />
                        <Tooltip />
                        <Line type="monotone" dataKey="accuracy" stroke="#38bdf8" strokeWidth={2} />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}