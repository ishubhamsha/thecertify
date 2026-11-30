import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BrainCircuit, Code2, Database, Layers3, LineChart } from "lucide-react";

export const Route = createFileRoute("/paths")({ component: LearningPathsPage });

const paths = [
  { title: "Python Beginner", icon: Code2, color: "text-sky-300", lessons: "8 guided courses", description: "From syntax and data types to practical automation and problem solving." },
  { title: "React Developer", icon: Layers3, color: "text-cyan-300", lessons: "7 guided courses", description: "Build modern interfaces with components, hooks, state, and APIs." },
  { title: "SQL Analyst", icon: Database, color: "text-emerald-300", lessons: "6 guided courses", description: "Query, model, clean, and communicate data with confidence." },
  { title: "Data Structures", icon: LineChart, color: "text-amber-300", lessons: "10 guided courses", description: "Master algorithms, complexity, patterns, and coding interviews." },
  { title: "Machine Learning", icon: BrainCircuit, color: "text-fuchsia-300", lessons: "9 guided courses", description: "Learn the foundations of models, features, evaluation, and deployment." },
];

function LearningPathsPage() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col font-sans text-white" style={{ backgroundColor: "hsl(var(--background))" }}>
      <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover pointer-events-none" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4" />
      <div className="absolute inset-0 bg-slate-950/75 pointer-events-none" />
      <header className="certify-header relative z-10"><nav className="certify-nav mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6"><Link to="/" className="nav-magnetic-item text-3xl text-foreground" style={{ fontFamily: "'Instrument Serif', serif" }}>Certify<sup className="text-xs">®</sup></Link><Link to="/coach" className="nav-magnetic-item rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider">AI Coach</Link></nav></header>
      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-6 py-12"><p className="font-mono text-[10px] uppercase tracking-[0.35em] text-emerald-300/80">Structured learning paths</p><h1 className="mt-4 max-w-3xl text-5xl leading-none sm:text-7xl" style={{ fontFamily: "'Instrument Serif', serif" }}>Learn by direction, not by scrolling.</h1><p className="mt-5 max-w-2xl text-slate-300">Follow a curated sequence, certify every course, and build toward a final path credential.</p><div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{paths.map((path) => { const Icon = path.icon; return <article key={path.title} className="liquid-glass rounded-2xl border border-white/10 p-6 transition-all hover:border-emerald-300/30 hover:bg-white/10"><Icon className={`h-7 w-7 ${path.color}`} /><h2 className="mt-6 text-2xl" style={{ fontFamily: "'Instrument Serif', serif" }}>{path.title}</h2><p className="mt-2 text-sm leading-relaxed text-slate-300">{path.description}</p><div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4"><span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{path.lessons}</span><Link to="/" className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300">Start <ArrowRight className="h-3 w-3" /></Link></div></article>; })}</div></main>
    </div>
  );
}
