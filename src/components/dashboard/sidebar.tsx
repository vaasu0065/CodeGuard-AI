"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, LayoutDashboard, GitFork, History, CreditCard, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Repositories", href: "/repositories", icon: GitFork },
  { name: "AI Reviews", href: "/reviews", icon: History },
  { name: "Billing & Plans", href: "/pricing", icon: CreditCard },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-950/80 backdrop-blur-md flex flex-col min-h-screen">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800/80">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <ShieldCheck className="h-5 w-5 text-white" />
        </div>
        <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          CodeGuard AI
        </span>
      </div>
      <nav className="flex-1 p-4 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60"
              )}
            >
              <Icon className={cn("h-4 w-4", isActive ? "text-indigo-400" : "text-slate-500")} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-800/80">
        <div className="rounded-xl bg-gradient-to-br from-indigo-950/40 via-slate-900/50 to-slate-900 p-4 border border-indigo-500/20">
          <p className="text-xs font-semibold text-indigo-300">Enterprise AI Engine</p>
          <p className="text-[11px] text-slate-400 mt-1">Powered by GPT-4o with OWASP security rules.</p>
        </div>
      </div>
    </aside>
  );
}
