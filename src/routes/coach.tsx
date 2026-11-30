import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { CalendarDays, Clock3, Sparkles, Target } from "lucide-react";
import { toast } from "sonner";
import { createStudyPlan } from "@/lib/study.functions";

export const Route = createFileRoute("/coach")({ component: StudyCoachPage });

type StudyPlan = {
  title: string;
  overview: string;
  weeklyFocus: { week: number; focus: string; milestone: string }[];
  schedule: { day: string; minutes: number; focus: string; tasks: string[] }[];
  habits: string[];
  assessmentPlan: string;
  firstStep: string;
};

function StudyCoachPage() {
  const createPlan = useServerFn(createStudyPlan);
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("beginner");
  const [hoursPerWeek, setHoursPerWeek] = useState("5");
  const [daysPerWeek, setDaysPerWeek] = useState("4");
  const [durationWeeks, setDurationWeeks] = useState("6");
  const [preferredStyle, setPreferredStyle] = useState("Video lessons, notes, and practice");
  const [constraints, setConstraints] = useState("");
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleCreatePlan(event: React.FormEvent) {
    event.preventDefault();
    if (!goal.trim()) { toast.error("Tell the coach what you want to learn."); return; }
    setLoading(true);
    try {
      const result = await createPlan({ data: {
        goal: goal.trim(), level: level as "beginner" | "intermediate" | "advanced",
        hoursPerWeek: Number(hoursPerWeek), daysPerWeek: Number(daysPerWeek),
        durationWeeks: Number(durationWeeks), preferredStyle, constraints,
      } });
      setPlan(result as StudyPlan);
      localStorage.setItem("certify_last_study_plan", JSON.stringify(result));
      toast.success("Your personalized study plan is ready.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not create study plan");
    } finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col font-sans text-white" style={{ backgroundColor: "hsl(var(--background))" }}>
      <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover pointer-events-none" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4" />
      <div className="absolute inset-0 bg-slate-950/75 pointer-events-none" />
      <header className="certify-header relative z-10"><nav className="certify-nav mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6"><Link to="/" className="nav-magnetic-item text-3xl text-foreground" style={{ fontFamily: "'Instrument Serif', serif" }}>Certify<sup className="text-xs">®</sup></Link><div className="flex items-center gap-3"><Link to="/paths" className="nav-magnetic-item rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider">Paths</Link><Link to="/community" className="nav-magnetic-item rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider">Community</Link><Link to="/" className="nav-magnetic-item rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider">Back home</Link></div></nav></header>
      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-6 py-12">
        <div className="max-w-3xl animate-fade-rise"><p className="font-mono text-[10px] uppercase tracking-[0.35em] text-emerald-300/80">AI study coach</p><h1 className="mt-4 text-5xl leading-none sm:text-7xl" style={{ fontFamily: "'Instrument Serif', serif" }}>Build a plan you can actually finish.</h1><p className="mt-5 max-w-2xl text-slate-300">Tell Certify what you want to learn, how much time you have, and how you prefer to study. The coach creates a practical weekly plan with milestones and assessment checkpoints.</p></div>
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleCreatePlan} className="liquid-glass rounded-2xl border border-white/10 p-6 lg:col-span-5 space-y-5">
            <div><label className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">What do you want to learn?</label><textarea value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="e.g. Become job-ready in React and build a portfolio project" className="mt-2 min-h-24 w-full rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-white outline-none focus:border-emerald-300/40" /></div>
            <div className="grid grid-cols-2 gap-3"><label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Level<select value={level} onChange={(e) => setLevel(e.target.value)} className="mt-2 h-10 w-full rounded-lg border border-white/10 bg-slate-950 px-3 text-sm text-white"><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label><label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Weeks<input type="number" min="1" max="52" value={durationWeeks} onChange={(e) => setDurationWeeks(e.target.value)} className="mt-2 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white" /></label></div>
            <div className="grid grid-cols-2 gap-3"><label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Hours/week<input type="number" min="1" max="80" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} className="mt-2 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white" /></label><label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Days/week<input type="number" min="1" max="7" value={daysPerWeek} onChange={(e) => setDaysPerWeek(e.target.value)} className="mt-2 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white" /></label></div>
            <div><label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Preferred study style<input value={preferredStyle} onChange={(e) => setPreferredStyle(e.target.value)} className="mt-2 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white" /></label></div>
            <div><label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Constraints or deadline <span className="text-muted-foreground/60">(optional)</span><input value={constraints} onChange={(e) => setConstraints(e.target.value)} placeholder="Work schedule, exam date, preferred days..." className="mt-2 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-muted-foreground/50" /></label></div>
            <button disabled={loading} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-400 font-mono text-xs font-bold uppercase tracking-wider text-slate-950 hover:bg-emerald-300 disabled:opacity-60"><Sparkles className="h-4 w-4" />{loading ? "Building plan…" : "Create my plan"}</button>
          </form>
          <section className="liquid-glass rounded-2xl border border-white/10 p-6 lg:col-span-7">
            {!plan ? <div className="flex h-full min-h-[460px] flex-col items-center justify-center text-center"><Target className="h-10 w-10 text-emerald-300" /><h2 className="mt-5 text-3xl" style={{ fontFamily: "'Instrument Serif', serif" }}>Your plan will appear here</h2><p className="mt-2 max-w-md text-sm text-muted-foreground">The coach balances learning, practice, revision, and assessment around your weekly availability.</p></div> : <div className="space-y-6"><div><p className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-300/80">Personalized roadmap</p><h2 className="mt-2 text-3xl" style={{ fontFamily: "'Instrument Serif', serif" }}>{plan.title}</h2><p className="mt-2 text-sm leading-relaxed text-slate-300">{plan.overview}</p></div><div className="grid gap-3 sm:grid-cols-2">{plan.weeklyFocus.map((week) => <div key={week.week} className="rounded-xl border border-white/10 bg-white/5 p-4"><p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">Week {week.week}</p><h3 className="mt-2 text-lg">{week.focus}</h3><p className="mt-1 text-xs text-muted-foreground">Milestone: {week.milestone}</p></div>)}</div><div><div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground"><CalendarDays className="h-4 w-4" /> Weekly schedule</div><div className="mt-3 space-y-2">{plan.schedule.map((item) => <div key={item.day} className="rounded-xl border border-white/10 bg-slate-950/30 p-3"><div className="flex items-center justify-between"><span className="font-semibold text-white">{item.day} · {item.focus}</span><span className="flex items-center gap-1 font-mono text-[10px] text-emerald-300"><Clock3 className="h-3 w-3" /> {item.minutes} min</span></div><ul className="mt-2 list-disc pl-5 text-xs text-muted-foreground">{item.tasks.map((task) => <li key={task}>{task}</li>)}</ul></div>)}</div></div><div className="grid gap-4 sm:grid-cols-2"><div><p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Habits</p><ul className="mt-2 space-y-1 text-sm text-slate-300">{plan.habits.map((habit) => <li key={habit}>• {habit}</li>)}</ul></div><div><p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">First step</p><p className="mt-2 text-sm text-slate-300">{plan.firstStep}</p><p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-emerald-300">{plan.assessmentPlan}</p></div></div></div>}
          </section>
        </div>
      </main>
    </div>
  );
}
