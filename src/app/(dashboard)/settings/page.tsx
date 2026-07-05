"use client";
import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, Shield, CreditCard, ExternalLink } from "lucide-react";

export default function SettingsPage() {
  const { data: session } = useSession();
  const [portalLoading, setPortalLoading] = useState(false);

  async function handleOpenPortal() {
    setPortalLoading(true);
    try {
      const res = await fetch("/api/billing/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Stripe Customer Portal requires active Stripe subscription in production.");
      }
    } catch (e) {
      console.error("Portal error:", e);
    } finally {
      setPortalLoading(false);
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-100">Account Settings</h2>
        <p className="text-sm text-slate-400 mt-1">Manage your GitHub identity, security preferences, and subscription billing.</p>
      </div>

      <Card className="bg-slate-900/60 border-slate-800">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <User className="h-4 w-4 text-indigo-400" /> Profile Information
          </CardTitle>
          <CardDescription>Your identity synced from GitHub OAuth.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
              <label className="text-xs font-semibold text-slate-400">Full Name</label>
              <div className="text-sm font-medium text-slate-200 mt-1">{session?.user?.name || "Not provided"}</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
              <label className="text-xs font-semibold text-slate-400">Email Address</label>
              <div className="text-sm font-medium text-slate-200 mt-1">{session?.user?.email || "Not provided"}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-900/60 border-slate-800">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-emerald-400" /> Subscription & Billing
          </CardTitle>
          <CardDescription>Manage your Stripe payment method, invoices, and plan upgrades.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between p-6 pt-0">
          <div>
            <div className="text-xs text-slate-400">Current Plan Status</div>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-bold text-slate-100">{session?.user?.subscriptionPlan || "FREE"} Plan</span>
              <Badge className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs py-0">Active</Badge>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleOpenPortal}
            disabled={portalLoading}
            className="border-slate-800 hover:bg-slate-800 text-slate-300 gap-2"
          >
            {portalLoading ? "Opening..." : "Manage Stripe Billing"} <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
