"use client";
import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Zap, Star } from "lucide-react";

export default function PricingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  async function handleSubscribe(planType: "PRO" | "TEAM", priceId: string) {
    setLoadingPlan(planType);
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planType, priceId: priceId || "mock_price_id" }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Stripe checkouts require STRIPE_SECRET_KEY in .env. Mock checkout triggered locally!");
      }
    } catch (e) {
      console.error("Checkout failed:", e);
    } finally {
      setLoadingPlan(null);
    }
  }

  return (
    <div className="space-y-12 animate-in fade-in duration-300 max-w-5xl mx-auto">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-bold tracking-tight text-slate-100">Subscription & Billing</h2>
        <p className="text-slate-400 max-w-xl mx-auto text-sm">
          Upgrade your plan to unlock unlimited AI code reviews, CWE security scans, and custom AWS worker queues.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="bg-slate-900/50 border-slate-800 flex flex-col justify-between">
          <div>
            <CardHeader>
              <CardTitle className="text-lg">Free Developer</CardTitle>
              <CardDescription>Perfect for personal side projects.</CardDescription>
              <div className="text-3xl font-bold text-white mt-4">$0 <span className="text-xs font-normal text-slate-500">/month</span></div>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-slate-400 pt-0">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> 20 AI Reviews / month</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Public & Private Repos</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Standard OWASP rules</div>
            </CardContent>
          </div>
          <CardFooter>
            <Button variant="outline" className="w-full border-slate-800" disabled>Current Plan</Button>
          </CardFooter>
        </Card>

        <Card className="bg-gradient-to-b from-indigo-950/40 to-slate-900/80 border-2 border-indigo-500 flex flex-col justify-between shadow-xl shadow-indigo-500/10 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            <Star className="h-3 w-3 fill-white" /> Popular
          </div>
          <div>
            <CardHeader>
              <CardTitle className="text-lg text-indigo-300">Pro Engineering</CardTitle>
              <CardDescription>For professional developers and maintainers.</CardDescription>
              <div className="text-3xl font-bold text-white mt-4">$29 <span className="text-xs font-normal text-slate-500">/month</span></div>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-slate-300 pt-0">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-400" /> Unlimited AI Reviews</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-400" /> Advanced CWE Vulnerability Scan</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-400" /> Inline PR Code Suggestions</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-400" /> AI Test & Doc Generator</div>
            </CardContent>
          </div>
          <CardFooter>
            <Button
              onClick={() => handleSubscribe("PRO", process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || "price_pro_mock")}
              disabled={loadingPlan === "PRO"}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25"
            >
              {loadingPlan === "PRO" ? "Redirecting..." : "Upgrade to Pro"}
            </Button>
          </CardFooter>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 flex flex-col justify-between">
          <div>
            <CardHeader>
              <CardTitle className="text-lg">Team Organization</CardTitle>
              <CardDescription>For growing software engineering teams.</CardDescription>
              <div className="text-3xl font-bold text-white mt-4">$99 <span className="text-xs font-normal text-slate-500">/month</span></div>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-slate-400 pt-0">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Everything in Pro</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Priority Worker Queue</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Custom Security Policies</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Dedicated SLA Support</div>
            </CardContent>
          </div>
          <CardFooter>
            <Button
              variant="outline"
              onClick={() => handleSubscribe("TEAM", process.env.NEXT_PUBLIC_STRIPE_TEAM_PRICE_ID || "price_team_mock")}
              disabled={loadingPlan === "TEAM"}
              className="w-full border-slate-800"
            >
              {loadingPlan === "TEAM" ? "Redirecting..." : "Upgrade to Team"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
