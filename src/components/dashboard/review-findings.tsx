"use client";
import React from "react";
import DOMPurify from "dompurify";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldAlert, Bug, Zap, CheckCircle, Lightbulb, FileCode } from "lucide-react";
import { ReviewFindings as ReviewFindingsType, ReviewFindingItem } from "@/types/review";

export function ReviewFindingsViewer({ findings }: { findings?: ReviewFindingsType }) {
  if (!findings) {
    return <p className="text-sm text-slate-400">No findings available for this review.</p>;
  }

  const secCount = findings.security?.length || 0;
  const bugCount = findings.bugs?.length || 0;
  const perfCount = findings.performance?.length || 0;
  const bpCount = findings.bestPractices?.length || 0;
  const sugCount = findings.suggestions?.length || 0;

  const renderFindingCard = (item: ReviewFindingItem, i: number) => {
    const cleanDesc = typeof window !== "undefined" ? DOMPurify.sanitize(item.description) : item.description;
    const cleanSug = item.suggestion ? (typeof window !== "undefined" ? DOMPurify.sanitize(item.suggestion) : item.suggestion) : null;

    const severityColors: Record<string, string> = {
      CRITICAL: "bg-rose-500/10 text-rose-400 border-rose-500/30",
      HIGH: "bg-orange-500/10 text-orange-400 border-orange-500/30",
      MEDIUM: "bg-amber-500/10 text-amber-400 border-amber-500/30",
      LOW: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    };

    return (
      <Card key={i} className="bg-slate-900/60 border-slate-800 mb-3">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className={severityColors[item.severity] || severityColors["LOW"]}>
                {item.severity}
              </Badge>
              <h4 className="font-semibold text-slate-100 text-sm">{item.title}</h4>
            </div>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1 bg-slate-950 px-2 py-1 rounded border border-slate-800">
              <FileCode className="h-3 w-3 text-slate-500" />
              {item.filename}:{item.line}
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: cleanDesc }} />
          {cleanSug && (
            <div className="mt-3 bg-slate-950 p-3 rounded-lg border border-slate-800/80 font-mono text-xs overflow-x-auto text-indigo-300">
              <div className="text-[10px] text-slate-500 mb-1 font-sans uppercase font-semibold">Suggested Fix</div>
              <pre><code>{cleanSug}</code></pre>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-indigo-950/30 via-slate-900/60 to-slate-900 border-indigo-500/20">
        <CardContent className="p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-400 mb-2">Executive AI Assessment</h3>
          <p className="text-sm text-slate-200 leading-relaxed">{findings.summary}</p>
        </CardContent>
      </Card>

      <Tabs defaultValue="security" className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-slate-950 p-1 border border-slate-800/80 rounded-xl">
          <TabsTrigger value="security" className="gap-2">
            <ShieldAlert className="h-4 w-4 text-rose-400" />
            Security <span className="ml-1 rounded-full bg-rose-500/20 px-2 py-0.5 text-xs text-rose-300">{secCount}</span>
          </TabsTrigger>
          <TabsTrigger value="bugs" className="gap-2">
            <Bug className="h-4 w-4 text-orange-400" />
            Bugs <span className="ml-1 rounded-full bg-orange-500/20 px-2 py-0.5 text-xs text-orange-300">{bugCount}</span>
          </TabsTrigger>
          <TabsTrigger value="performance" className="gap-2">
            <Zap className="h-4 w-4 text-amber-400" />
            Performance <span className="ml-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-xs text-amber-300">{perfCount}</span>
          </TabsTrigger>
          <TabsTrigger value="bestPractices" className="gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            Best Practices <span className="ml-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-300">{bpCount}</span>
          </TabsTrigger>
          <TabsTrigger value="suggestions" className="gap-2">
            <Lightbulb className="h-4 w-4 text-blue-400" />
            Suggestions <span className="ml-1 rounded-full bg-blue-500/20 px-2 py-0.5 text-xs text-blue-300">{sugCount}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="security" className="mt-4">
          {secCount === 0 ? <p className="text-sm text-slate-400 text-center py-8">No security vulnerabilities detected.</p> : findings.security.map(renderFindingCard)}
        </TabsContent>
        <TabsContent value="bugs" className="mt-4">
          {bugCount === 0 ? <p className="text-sm text-slate-400 text-center py-8">No code bugs detected.</p> : findings.bugs.map(renderFindingCard)}
        </TabsContent>
        <TabsContent value="performance" className="mt-4">
          {perfCount === 0 ? <p className="text-sm text-slate-400 text-center py-8">No performance bottlenecks detected.</p> : findings.performance.map(renderFindingCard)}
        </TabsContent>
        <TabsContent value="bestPractices" className="mt-4">
          {bpCount === 0 ? <p className="text-sm text-slate-400 text-center py-8">No best practice issues noted.</p> : findings.bestPractices.map(renderFindingCard)}
        </TabsContent>
        <TabsContent value="suggestions" className="mt-4">
          {sugCount === 0 ? <p className="text-sm text-slate-400 text-center py-8">No refactoring suggestions.</p> : findings.suggestions.map(renderFindingCard)}
        </TabsContent>
      </Tabs>
    </div>
  );
}
