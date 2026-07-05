"use client";
import React, { useEffect, useState } from "react";
import { RepositoryList } from "@/components/dashboard/repository-list";
import { Dialog, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSpinner } from "@/components/shared/loading-spinner";
import { GitFork, Plus, CheckCircle2 } from "lucide-react";

export default function RepositoriesPage() {
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [owner, setOwner] = useState("");
  const [name, setName] = useState("");
  const [repoId, setRepoId] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchRepos() {
    try {
      const res = await fetch("/api/repositories");
      const data = await res.json();
      if (data.repositories) setRepos(data.repositories);
    } catch (e) {
      console.error("Failed to fetch repositories:", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRepos();
  }, []);

  async function handleConnect(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/repositories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ owner, name, githubRepoId: repoId || Date.now().toString(), private: isPrivate }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error?.owner?._errors?.[0] || data.error || "Failed to connect repository");
      }
      setIsDialogOpen(false);
      setOwner("");
      setName("");
      setRepoId("");
      fetchRepos();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDisconnect(id: string) {
    if (!confirm("Are you sure you want to disconnect this repository? Live GitHub webhooks will be deactivated.")) return;
    try {
      await fetch(`/api/repositories/${id}`, { method: "DELETE" });
      fetchRepos();
    } catch (e) {
      console.error("Failed to delete repository:", e);
    }
  }

  if (loading) {
    return <div className="flex justify-center items-center h-96"><LoadingSpinner /></div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-100">Repository Management</h2>
          <p className="text-sm text-slate-400 mt-1">Connect your GitHub repositories to activate automated AI PR code reviews.</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-md gap-2">
          <Plus className="h-4 w-4" /> Connect Repository
        </Button>
      </div>

      {repos.length === 0 ? (
        <EmptyState
          title="No Repositories Connected"
          description="Connect your first GitHub repository to start receiving automated AI code reviews and security scans on every Pull Request."
          actionLabel="Connect Repository"
          onAction={() => setIsDialogOpen(true)}
          icon={GitFork}
        />
      ) : (
        <RepositoryList repositories={repos} onDisconnect={handleDisconnect} />
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTitle>Connect GitHub Repository</DialogTitle>
        <DialogDescription>
          Enter your GitHub repository details below. CodeGuard AI will automatically register an HMAC SHA-256 webhook to monitor Pull Request events.
        </DialogDescription>
        
        <form onSubmit={handleConnect} className="space-y-4 mt-6">
          {error && (
            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
              {error}
            </div>
          )}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Repository Owner / Organization</label>
            <input
              type="text"
              required
              placeholder="e.g. facebook or vercel"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              className="w-full h-10 px-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Repository Name</label>
            <input
              type="text"
              required
              placeholder="e.g. react or next.js"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-10 px-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">GitHub Repository ID (Optional)</label>
            <input
              type="text"
              placeholder="e.g. 102938475 (auto-generated if left empty)"
              value={repoId}
              onChange={(e) => setRepoId(e.target.value)}
              className="w-full h-10 px-3 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="privateCheck"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
              className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
            />
            <label htmlFor="privateCheck" className="text-xs text-slate-300 cursor-pointer">This is a private repository</label>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting} className="bg-indigo-600 hover:bg-indigo-500 text-white">
              {submitting ? "Connecting..." : "Register Webhook"}
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
