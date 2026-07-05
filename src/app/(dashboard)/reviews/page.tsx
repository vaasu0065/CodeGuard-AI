"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { History, CheckCircle2, AlertCircle, Clock, ArrowRight, GitPullRequest } from "lucide-react";

export default function ReviewsHistoryPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/reviews?limit=50");
        const data = await res.json();
        if (data.reviews) setReviews(data.reviews);
      } catch (e) {
        console.error("Failed to load reviews:", e);
      } finally {
        setLoading(false);
      }
    }
    fetchReviews();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-96"><LoadingSpinner /></div>;
  }

  const statusColors: Record<string, { bg: string; text: string; icon: any }> = {
    COMPLETED: { bg: "bg-emerald-500/10 border-emerald-500/20", text: "text-emerald-400", icon: CheckCircle2 },
    PROCESSING: { bg: "bg-indigo-500/10 border-indigo-500/20", text: "text-indigo-400", icon: Clock },
    PENDING: { bg: "bg-amber-500/10 border-amber-500/20", text: "text-amber-400", icon: Clock },
    FAILED: { bg: "bg-rose-500/10 border-rose-500/20", text: "text-rose-400", icon: AlertCircle },
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-100">AI Code Review History</h2>
        <p className="text-sm text-slate-400 mt-1">Audit trail of all automated Pull Request inspections and security assessments.</p>
      </div>

      {reviews.length === 0 ? (
        <EmptyState
          title="No AI Reviews Yet"
          description="When a Pull Request is opened or updated on a connected repository, CodeGuard AI will automatically inspect the diff and generate a report here."
          icon={History}
        />
      ) : (
        <div className="space-y-3">
          {reviews.map((rev) => {
            const statusInfo = statusColors[rev.status] || statusColors["PENDING"];
            const StatusIcon = statusInfo.icon;
            return (
              <Link key={rev.id} href={`/reviews/${rev.id}`}>
                <Card className="bg-slate-900/60 border-slate-800/80 hover:border-slate-700/80 transition-all duration-200">
                  <CardContent className="p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`h-10 w-10 rounded-xl border flex items-center justify-center ${statusInfo.bg}`}>
                        <GitPullRequest className={`h-5 w-5 ${statusInfo.text}`} />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-100 hover:text-indigo-400 transition-colors flex items-center gap-2">
                          {rev.pullRequestTitle || `Pull Request #${rev.pullRequestNumber}`}
                          <Badge variant="outline" className={`${statusInfo.bg} ${statusInfo.text} text-[10px] py-0`}>
                            {rev.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          {rev.repository?.fullName || "Repository"} • PR #{rev.pullRequestNumber} • Commit <span className="font-mono text-slate-300">{rev.commitSha?.slice(0, 7)}</span> • {new Date(rev.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden md:block">
                        <div className="text-xs font-mono text-slate-400">{rev.tokensUsed} tokens</div>
                        <div className="text-[10px] text-slate-500">GPT-4o Engine</div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-500" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
