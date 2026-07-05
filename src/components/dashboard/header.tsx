"use client";
import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { LogOut, User as UserIcon, Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function DashboardHeader() {
  const { data: session } = useSession();

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/60 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <h1 className="text-sm font-medium text-slate-400">
          Welcome back, <span className="text-slate-100 font-semibold">{session?.user?.name || "Developer"}</span>
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 gap-1.5 px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Worker Active
        </Badge>
        <button className="h-9 w-9 rounded-lg border border-slate-800 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-slate-200 transition-colors">
          <Bell className="h-4 w-4" />
        </button>
        <div className="h-4 w-[1px] bg-slate-800" />
        <div className="flex items-center gap-3">
          {session?.user?.image ? (
            <img src={session.user.image} alt="Avatar" className="h-8 w-8 rounded-full border border-slate-700" />
          ) : (
            <div className="h-8 w-8 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-semibold text-xs">
              <UserIcon className="h-4 w-4" />
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="text-slate-400 hover:text-rose-400 gap-2"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
