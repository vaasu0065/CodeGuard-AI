"use client";
import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { UsageChart } from "@/components/dashboard/usage-chart";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { EmptyState } from "@/components/shared/empty-state";
import { GitFork, History, ArrowRight, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import Link from "next/link";

export default function DashboardOverview() {
  const { data: session, status } = useSession();
  const [repos, setRepos] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "authenticated") {
      async function fetchData() {
        try {
          const [repoRes, revRes] = await Promise.all([
            fetch("/api/repositories"),
            fetch("/api/reviews?limit=5"),
          ]);
          const repoData = await repoRes.json();
          const revData = await revRes.json();
          if (repoData.repositories) setRepos(repoData.repositories);
          if (revData.reviews) setReviews(revData.reviews);
        } catch (e) {
          console.error("Failed to load overview data:", e);
        } finally {
          setLoading(false);
        }
      }
      fetchData();
    } else if (status === "unauthenticated") {
      setLoading(false);
    }
  }, [status]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner />
      </div>
    );
  }

  const totalReviews = reviews.length;
  const securityIssues = reviews.reduce((acc, r) => {
    const sec = (r.findings as any)?.security;
    return acc + (Array.isArray(sec) ? sec.length : 0);
  }, 0);

  const statusColors: Record<string, { bg: string; text: string; icon: any }> = {
    COMPLETED: { bg: "bg-emerald-500/10 border-emerald-500/20", text: "text-emerald-400", icon: CheckCircle2 },
    PROCESSING: { bg: "bg-indigo-500/10 border-indigo-500/20", text: "text-indigo-400", icon: Clock },
    PENDING: { bg: "bg-amber-500/10 border-amber-500/20", text: "text-amber-400", icon: Clock },
    FAILED: { bg: "bg-rose-500/10 border-rose-500/20", text: "text-rose-400", icon: AlertCircle },
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-100">Engineering Overview</h2>
          <p className="text-sm text-slate-400 mt-1">Real-time metrics from autonomous AI code reviews and security inspections.</p>
        </div>
        <Link href="/repositories">
          <Button className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-md gap-2">
            <GitFork className="h-4 w-4" /> Connect Repository
          </Button>
        </Link>
      </div>

      <StatsCards
        totalRepos={repos.length}
        totalReviews={totalReviews}
        securityIssues={securityIssues}
        planName={session?.user?.subscriptionPlan || "FREE"}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <UsageChart />
        </div>
        <div>
          <Card className="bg-slate-900/50 border-slate-800 h-full flex flex-col justify-between">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Security Posture</CardTitle>
              <CardDescription>OWASP CWE checks enforced across active webhooks.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span>SQL Injection (CWE-89)</span>
                  <span className="text-emerald-400">Protected</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span>Cross-Site Scripting (CWE-79)</span>
                  <span className="text-emerald-400">Protected</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span>Hardcoded Secrets (CWE-798)</span>
                  <span className="text-emerald-400">Protected</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span>Broken Access Control (CWE-284)</span>
                  <span className="text-indigo-400">Active Scan</span>
                </div>
              </div>
              <div className="text-xs text-slate-500 text-center">
                All pull request diffs are scanned in isolated AWS Fargate workers.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="bg-slate-900/50 border-slate-800">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-semibold">Recent AI Reviews</CardTitle>
            <CardDescription>Latest automated PR evaluations and security reports.</CardDescription>
          </div>
          <Link href="/reviews">
            <Button variant="ghost" size="sm" className="text-indigo-400 hover:text-indigo-300 gap-1 text-xs">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {reviews.length === 0 ? (
            <EmptyState
              title="No AI Reviews Yet"
              description="Connect a GitHub repository or open a Pull Request to trigger your first automated AI review."
              icon={History}
            />
          ) : (
            <div className="space-y-3">
              {reviews.map((rev) => {
                const statusInfo = statusColors[rev.status] || statusColors["PENDING"];
                const StatusIcon = statusInfo.icon;
                return (
                  <Link key={rev.id} href={`/reviews/${rev.id}`}>
                    <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/80 flex items-center justify-between transition-all duration-200">
                      <div className="flex items-center gap-4">
                        <div className={`h-9 w-9 rounded-lg border flex items-center justify-center ${statusInfo.bg}`}>
                          <StatusIcon className={`h-4 w-4 ${statusInfo.text}`} />
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-slate-200 hover:text-indigo-400 transition-colors">
                            {rev.pullRequestTitle || `Pull Request #${rev.pullRequestNumber}`}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            {rev.repository?.fullName || "Repository"} • PR #{rev.pullRequestNumber} • {new Date(rev.createdAt).toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className={`${statusInfo.bg} ${statusInfo.text} text-[10px] py-0`}>
                          {rev.status}
                        </Badge>
                        <span className="text-xs font-mono text-slate-500">{rev.tokensUsed} tokens</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
