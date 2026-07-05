"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GitFork, Trash2, ExternalLink, Lock, Globe } from "lucide-react";

export function RepositoryList({
  repositories,
  onDisconnect,
}: {
  repositories: any[];
  onDisconnect: (id: string) => void;
}) {
  if (repositories.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {repositories.map((repo) => (
        <Card key={repo.id} className="bg-slate-900/60 border-slate-800/80 hover:border-slate-700/80 transition-all duration-200">
          <CardContent className="p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <GitFork className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://github.com/${repo.fullName}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-slate-100 hover:text-indigo-400 transition-colors flex items-center gap-1.5"
                  >
                    {repo.fullName}
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                  </a>
                  {repo.private ? (
                    <Badge variant="outline" className="bg-slate-800 text-slate-300 border-slate-700 gap-1 text-[10px] py-0">
                      <Lock className="h-3 w-3" /> Private
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-slate-800 text-slate-300 border-slate-700 gap-1 text-[10px] py-0">
                      <Globe className="h-3 w-3" /> Public
                    </Badge>
                  )}
                  {repo.isActive ? (
                    <Badge className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] py-0 hover:bg-emerald-500/20">
                      Webhook Active
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="text-[10px] py-0">Inactive</Badge>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Connected on {new Date(repo.createdAt).toLocaleDateString()} • {repo._count?.reviews || 0} AI Reviews conducted
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDisconnect(repo.id)}
              className="text-slate-400 hover:text-rose-400 hover:border-rose-500/30 hover:bg-rose-500/10"
            >
              <Trash2 className="h-4 w-4 mr-1.5" />
              Disconnect
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
