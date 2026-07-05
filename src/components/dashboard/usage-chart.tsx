"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Week 1", reviews: 4, vulnerabilities: 1 },
  { name: "Week 2", reviews: 12, vulnerabilities: 3 },
  { name: "Week 3", reviews: 18, vulnerabilities: 2 },
  { name: "Week 4", reviews: 29, vulnerabilities: 5 },
];

export function UsageChart() {
  return (
    <Card className="bg-slate-900/50 border-slate-800">
      <CardHeader>
        <CardTitle className="text-base font-semibold">AI Review Activity</CardTitle>
        <CardDescription>Automated PR reviews and security detections over the past 30 days.</CardDescription>
      </CardHeader>
      <CardContent className="h-72 w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorReviews" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorVuln" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", color: "#f8fafc" }}
            />
            <Area type="monotone" dataKey="reviews" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorReviews)" name="PR Reviews" />
            <Area type="monotone" dataKey="vulnerabilities" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorVuln)" name="Security Alerts" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
