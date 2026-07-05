import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldCheck, GitPullRequest, Zap, Lock, ArrowRight, Code2, CheckCircle2, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      {/* Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-lg fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              CodeGuard AI
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#security" className="hover:text-white transition-colors">Security</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-slate-300 hover:text-white">Sign In</Button>
            </Link>
            <Link href="/login">
              <Button className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 gap-2">
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-36 pb-24 px-6 relative">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-600/20 via-violet-600/15 to-transparent rounded-full blur-3xl -z-10 pointer-events-none animate-pulse" />
        
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
            GPT-4o Powered Autonomous Engineering Agent
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Automated Code Reviews & Security at Warp Speed.
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Connect your GitHub repositories in one click. CodeGuard AI autonomously reviews Pull Requests, catches OWASP vulnerabilities, suggests inline fixes, and generates unit tests instantly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/login" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-xl shadow-indigo-500/25 gap-2.5 h-12 px-8 text-base">
                Connect GitHub Free <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <a href="#features" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-slate-300 h-12 px-8 text-base">
                Explore Architecture
              </Button>
            </a>
          </div>
        </div>

        {/* Code Review Mockup Window */}
        <div className="max-w-5xl mx-auto mt-16 rounded-2xl border border-slate-800 bg-slate-900/80 shadow-2xl overflow-hidden backdrop-blur-xl">
          <div className="h-10 bg-slate-950 px-4 flex items-center gap-2 border-b border-slate-800">
            <div className="h-3 w-3 rounded-full bg-rose-500/80" />
            <div className="h-3 w-3 rounded-full bg-amber-500/80" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 text-xs font-mono text-slate-500">github.com/enterprise/payment-service/pull/142</span>
          </div>
          <div className="p-6 md:p-8 font-mono text-xs md:text-sm text-slate-300 space-y-4 overflow-x-auto">
            <div className="flex items-start gap-4">
              <span className="text-slate-600 select-none">44</span>
              <span className="text-rose-400">- const query = &quot;SELECT * FROM users WHERE email = &apos;&quot; + req.body.email + &quot;&apos;&quot;;</span>
            </div>
            <div className="flex items-start gap-4 bg-emerald-500/10 p-2 rounded border border-emerald-500/20">
              <span className="text-emerald-500 select-none">44</span>
              <span className="text-emerald-300">+ const query = 'SELECT * FROM users WHERE email = $1';</span>
            </div>
            <div className="ml-8 mt-2 p-4 rounded-xl bg-slate-950 border border-rose-500/30 text-sans font-sans space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 text-xs font-bold">🚨 CRITICAL</span>
                <span className="font-semibold text-slate-200">SQL Injection / CWE-89 Detected</span>
              </div>
              <p className="text-xs text-slate-400">Unsanitized user input concatenated directly into SQL command string. An attacker could inject arbitrary SQL statements.</p>
              <div className="text-xs text-indigo-400 font-semibold mt-1">✨ CodeGuard AI automatically posted inline suggestion to PR #142</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 border-t border-slate-800/80 bg-slate-900/30">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Built for Principal Engineers & SecOps</h2>
            <p className="text-slate-400">Everything your team needs to ship secure, high-performance software without slowing down the release cycle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-indigo-500/50 transition-all duration-300 space-y-4">
              <div className="h-12 w-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <GitPullRequest className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100">Autonomous PR Analysis</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Listens to GitHub Webhooks in real-time. Instantly inspects diff hunks across bugs, performance, and best practices.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-rose-500/50 transition-all duration-300 space-y-4">
              <div className="h-12 w-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100">OWASP & CWE Security Guard</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Actively identifies SQL injection, XSS, hardcoded secrets, and broken access controls before code ever reaches production.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-emerald-500/50 transition-all duration-300 space-y-4">
              <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Code2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100">AI Test & Doc Generator</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Generate comprehensive Jest unit tests, TSDoc comments, and REST API markdown documentation with a single click in the dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 border-t border-slate-800/80">
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Transparent, Scalable Pricing</h2>
            <p className="text-slate-400">Start free with personal repositories. Upgrade as your team scales.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-300">Free Tier</h3>
                <div className="text-4xl font-extrabold text-white">$0 <span className="text-sm font-normal text-slate-500">/month</span></div>
                <ul className="space-y-3 text-sm text-slate-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Up to 20 AI Reviews/mo</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Public & Private Repos</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Standard Security Rules</li>
                </ul>
              </div>
              <Link href="/login" className="w-full">
                <Button variant="outline" className="w-full border-slate-700">Get Started Free</Button>
              </Link>
            </div>

            <div className="p-8 rounded-2xl border-2 border-indigo-500 bg-gradient-to-b from-indigo-950/40 to-slate-900/80 space-y-6 flex flex-col justify-between shadow-2xl shadow-indigo-500/10 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-indigo-500 text-white text-[10px] font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-indigo-300">Pro Developer</h3>
                <div className="text-4xl font-extrabold text-white">$29 <span className="text-sm font-normal text-slate-500">/month</span></div>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-400" /> Unlimited AI Reviews</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-400" /> Advanced CWE Vulnerability Scan</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-400" /> Inline PR Code Suggestions</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-indigo-400" /> AI Test & Doc Generator</li>
                </ul>
              </div>
              <Link href="/login" className="w-full">
                <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25">Upgrade to Pro</Button>
              </Link>
            </div>

            <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/40 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-300">Team Organization</h3>
                <div className="text-4xl font-extrabold text-white">$99 <span className="text-sm font-normal text-slate-500">/month</span></div>
                <ul className="space-y-3 text-sm text-slate-400">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Everything in Pro</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Priority Worker Queue</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Custom Security Policies</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-400" /> Dedicated SLA Support</li>
                </ul>
              </div>
              <Link href="/login" className="w-full">
                <Button variant="outline" className="w-full border-slate-700">Contact Sales</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-12 px-6 bg-slate-950 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400 font-semibold">
            <ShieldCheck className="h-4 w-4 text-indigo-400" />
            CodeGuard AI
          </div>
          <p>© 2026 CodeGuard AI Inc. All rights reserved. Built with Next.js 15, Prisma & GPT-4o.</p>
        </div>
      </footer>
    </div>
  );
}
