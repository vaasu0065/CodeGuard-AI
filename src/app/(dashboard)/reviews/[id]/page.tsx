"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ReviewFindingsViewer } from "@/components/dashboard/review-findings";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { ArrowLeft, GitPullRequest, ExternalLink, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function ReviewDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [review, setReview] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    async function fetchDetail() {
      try {
        const res = await fetch(`/api/reviews/${id}`);
        const data = await res.json();
        if (data.review) setReview(data.review);
      } catch (e) {
        console.error("Failed to load review detail:", e);
      } finally {
        setLoading(false);
      }
    }
    fetchDetail();
  }, [id]);

  if (loading) {
    return <div className="flex justify-center items-center h-96"><LoadingSpinner /></div>;
  }

  if (!review) {
    return (
      <div className="text-center py-20 space-y-4">
        <p className="text-slate-400">Review report not found.</p>
        <Link href="/reviews"><Button variant="outline">Back to Reviews</Button></Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto">
      <div className="flex items-center gap-4">
        <Link href="/reviews">
          <Button variant="outline" size="icon" className="h-9 w-9 border-slate-800 bg-slate-900">
            <ArrowLeft className="h-4 w-4 text-slate-400" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-100">{review.pullRequestTitle || `Pull Request #${review.pullRequestNumber}`}</h2>
            <Badge className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs py-0.5">
              {review.status}
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
            <span>{review.repository?.fullName || "Repository"}</span> • <span>PR #{review.pullRequestNumber}</span> • <span className="font-mono text-slate-300">{review.commitSha?.slice(0, 7)}</span> • <span>{new Date(review.createdAt).toLocaleString()}</span>
          </p>
        </div>
        <a
          href={`https://github.com/${review.repository?.fullName}/pull/${review.pullRequestNumber}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="outline" size="sm" className="gap-2 border-slate-800 text-slate-300">
            View on GitHub <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        </a>
      </div>

      <ReviewFindingsViewer findings={review.findings} />
    </div>
  );
}
