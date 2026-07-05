import { Card, CardContent } from "@/components/ui/card";
import { GitFork, ShieldAlert, CheckCircle2, Zap } from "lucide-react";

export function StatsCards({
  totalRepos,
  totalReviews,
  securityIssues,
  planName,
}: {
  totalRepos: number;
  totalReviews: number;
  securityIssues: number;
  planName: string;
}) {
  const stats = [
    { title: "Connected Repositories", value: totalRepos.toString(), icon: GitFork, color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20" },
    { title: "Total AI Reviews", value: totalReviews.toString(), icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
    { title: "Security Alerts Prevented", value: securityIssues.toString(), icon: ShieldAlert, color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20" },
    { title: "Current Subscription Plan", value: planName, icon: Zap, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <Card key={i} className="bg-gradient-to-br from-slate-900/80 to-slate-900/40 border-slate-800/80 hover:border-slate-700/80 transition-all duration-300">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400 tracking-wide uppercase">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-100 mt-2">{stat.value}</p>
              </div>
              <div className={`h-12 w-12 rounded-xl border flex items-center justify-center ${stat.bg} shadow-sm`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
