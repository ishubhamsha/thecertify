import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { listCertificates, deleteCertificate } from "@/lib/certificates.functions";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const { user, loading, signOut } = useAuth();
  const nav = useNavigate();
  const navRef = useRef<HTMLElement>(null);
  const listFn = useServerFn(listCertificates);
  const delFn = useServerFn(deleteCertificate);
  const qc = useQueryClient();

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
  }, [user, loading, nav]);

  const { data, isLoading } = useQuery({
    queryKey: ["certificates"],
    queryFn: () => listFn(),
    enabled: !!user,
  });

  const del = useMutation({
    mutationFn: (id: string) => delFn({ data: { id } }),
    onSuccess: () => {
      toast.success("Certificate removed.");
      qc.invalidateQueries({ queryKey: ["certificates"] });
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Failed"),
  });

  const certs = data?.certificates ?? [];
  const totalScore = certs.reduce((a, c: any) => a + c.score, 0);
  const totalQuestions = certs.reduce((a, c: any) => a + c.total_questions, 0);
  const avgPct = totalQuestions ? Math.round((totalScore / totalQuestions) * 100) : 0;
  const [studyStreak, setStudyStreak] = useState(0);

  useEffect(() => {
    try {
      const dates: string[] = JSON.parse(localStorage.getItem("leetcode_solved_dates") || "[]");
      const unique = new Set(dates);
      let streak = 0;
      const cursor = new Date();
      while (unique.has(cursor.toISOString().slice(0, 10))) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
      setStudyStreak(streak);
    } catch { setStudyStreak(0); }
  }, []);

  const dashboardTopics = useMemo(() => Array.from(new Set(certs.flatMap((c: any) => c.topics ?? []))), [certs]);
  const weakSkills = useMemo(() => Array.from(new Set(certs.filter((c: any) => c.total_questions > 0 && c.score / c.total_questions < 0.8).flatMap((c: any) => c.topics ?? []))).slice(0, 6), [certs]);
  const nextTopic = weakSkills[0] || dashboardTopics[dashboardTopics.length - 1] || "a new skill";

  function handleNavPointerMove(event: React.PointerEvent<HTMLElement>) {
    const element = navRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--nav-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--nav-y", `${event.clientY - rect.top}px`);
    element.style.setProperty("--nav-opacity", "1");
  }

  function handleNavPointerLeave() {
    navRef.current?.style.setProperty("--nav-opacity", "0");
  }

  return (
    <div className="h-screen max-h-screen relative overflow-hidden flex flex-col font-sans select-none" style={{ backgroundColor: "hsl(var(--background))" }}>
      {/* Fullscreen Starry Sky Background */}
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
      />
      <div className="absolute inset-0 w-full h-full bg-black/60 z-0 pointer-events-none" />

      {/* Glassmorphic Navigation Bar */}
      <header className="certify-header relative z-10 w-full">
        <nav ref={navRef} onPointerMove={handleNavPointerMove} onPointerEnter={() => navRef.current?.style.setProperty("--nav-opacity", "1")} onPointerLeave={handleNavPointerLeave} className="certify-nav flex flex-row justify-between items-center px-4 py-3.5 sm:px-6 max-w-7xl mx-auto">
          {/* Logo */}
          <Link
            to="/"
            className="nav-magnetic-item text-3xl tracking-tight text-foreground hover:opacity-90 transition-opacity font-normal select-none cursor-pointer"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Certify<sup className="text-xs">®</sup>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/verify"
              search={{ id: "" }}
              className="nav-magnetic-item text-xs uppercase tracking-wider text-muted-foreground hover:text-white transition-colors"
            >
              Verify Cert
            </Link>
            <Link
              to="/"
              className="nav-magnetic-item text-xs uppercase tracking-wider text-muted-foreground hover:text-white transition-colors"
            >
              + New Certification
            </Link>
            <Link
              to="/coach"
              className="nav-magnetic-item text-xs uppercase tracking-wider text-muted-foreground hover:text-white transition-colors"
            >
              Study Coach
            </Link>
            <Link
              to="/paths"
              className="nav-magnetic-item text-xs uppercase tracking-wider text-muted-foreground hover:text-white transition-colors"
            >
              Learning Paths
            </Link>
            <Link
              to="/community"
              className="nav-magnetic-item text-xs uppercase tracking-wider text-muted-foreground hover:text-white transition-colors"
            >
              Community
            </Link>
            <span className="hidden md:inline text-xs uppercase tracking-wider text-muted-foreground/60 select-none">
              {user?.email}
            </span>

            <button
              type="button"
              onClick={async () => {
                await signOut();
                nav({ to: "/auth" });
              }}
              className="nav-magnetic-item liquid-glass rounded-full px-6 py-2.5 text-sm text-foreground hover:scale-[1.03] transition-all cursor-pointer font-semibold"
            >
              Sign Out
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 py-10 space-y-10 overflow-y-auto">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between animate-fade-rise">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold mb-2 select-none">
              Dashboard
            </div>
            <h1 className="text-4xl md:text-5xl font-normal text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Your certifications
            </h1>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const id = String(fd.get("id") || "").trim();
              if (id) nav({ to: "/verify", search: { id } });
            }}
            className="flex w-full max-w-md gap-3 select-none"
          >
            <input
              name="id"
              placeholder="Search by certificate ID…"
              className="h-10 flex-1 border border-white/10 bg-white/5 rounded-full px-5 font-mono text-xs text-white placeholder-muted-foreground/45 outline-none focus:border-white/30 transition-all"
            />
            <button
              type="submit"
              className="h-10 rounded-full bg-white text-black font-semibold text-xs px-6 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              Verify →
            </button>
          </form>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 divide-x divide-white/10 border border-white/10 liquid-glass rounded-2xl overflow-hidden shadow-xl select-none animate-fade-rise">
          <Stat label="Courses" value={String(certs.length)} />
          <Stat label="Avg score" value={`${avgPct}%`} />
          <Stat
            label="Passed"
            value={String(
              certs.filter((c: any) => c.score / c.total_questions >= 0.7).length,
            )}
          />
        </div>

        {/* Learner progress dashboard */}
        <section className="grid gap-4 md:grid-cols-3 animate-fade-rise">
          <div className="liquid-glass rounded-2xl border border-white/10 p-5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground"><span>Progress</span><span className="text-emerald-300">{avgPct}%</span></div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" style={{ width: `${avgPct}%` }} /></div>
            <p className="mt-3 text-xs text-muted-foreground">Average verified assessment progress</p>
          </div>
          <div className="liquid-glass rounded-2xl border border-white/10 p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Study streak</div>
            <div className="mt-2 text-4xl text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>{studyStreak}<span className="ml-2 text-lg text-muted-foreground">days</span></div>
            <p className="mt-1 text-xs text-muted-foreground">Keep learning daily to extend it</p>
          </div>
          <div className="liquid-glass rounded-2xl border border-white/10 p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Certificates earned</div>
            <div className="mt-2 text-4xl text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>{certs.length}</div>
            <p className="mt-1 text-xs text-muted-foreground">{certs.filter((c: any) => c.score / c.total_questions >= 0.7).length} passed assessments</p>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3 animate-fade-rise">
          <div className="liquid-glass rounded-2xl border border-white/10 p-5 lg:col-span-2">
            <div className="flex items-center justify-between"><div><div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Completed topics</div><div className="mt-2 text-2xl text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>{dashboardTopics.length || 0} topics</div></div><Link to="/paths" className="font-mono text-[10px] uppercase tracking-wider text-emerald-300 underline">Explore paths →</Link></div>
            <div className="mt-4 flex flex-wrap gap-2">{dashboardTopics.length ? dashboardTopics.map((topic) => <span key={topic} className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-200">{topic}</span>) : <span className="text-sm text-muted-foreground">Complete an assessment to start building your skill map.</span>}</div>
          </div>
          <div className="liquid-glass rounded-2xl border border-white/10 p-5"><div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Weak skills</div><div className="mt-4 space-y-2">{weakSkills.length ? weakSkills.map((skill) => <div key={skill} className="flex items-center justify-between rounded-lg border border-amber-300/10 bg-amber-300/5 px-3 py-2 text-xs text-amber-100"><span>{skill}</span><span className="font-mono text-[9px] text-amber-300">review</span></div>) : <p className="text-sm text-muted-foreground">No weak skills detected yet.</p>}</div></div>
        </section>

        <section className="liquid-glass rounded-2xl border border-white/10 p-5 animate-fade-rise"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><div className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-300/80">Recommended next video</div><h2 className="mt-1 text-2xl text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>Keep going with {nextTopic}</h2><p className="mt-1 text-sm text-muted-foreground">Use Certify's video search to find your next focused lesson.</p></div><Link to="/" className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-black hover:scale-[1.02]">Find a lesson →</Link></div></section>

        {/* Assessment history */}
        {certs.length > 0 && <section className="liquid-glass rounded-2xl border border-white/10 p-5 animate-fade-rise"><div className="flex items-center justify-between"><div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Assessment history</div><span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground/60">Latest first</span></div><div className="mt-4 space-y-2">{certs.slice(0, 5).map((c: any) => { const pct = Math.round((c.score / c.total_questions) * 100); return <div key={`history-${c.id}`} className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="truncate text-sm text-white">{c.video_title}</div><div className="mt-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{new Date(c.created_at).toLocaleDateString()} · {c.difficulty} · {c.total_questions} questions</div></div><span className={`font-mono text-xs font-semibold ${pct >= 70 ? "text-emerald-300" : "text-rose-300"}`}>{pct}% {pct >= 70 ? "PASS" : "RETRY"}</span></div>; })}</div></section>}

        {/* Certificates Section */}
        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-40 rounded-2xl bg-white/5" />
            ))}
          </div>
        ) : certs.length === 0 ? (
          <div className="border border-dashed border-white/20 p-12 text-center rounded-2xl liquid-glass animate-fade-rise">
            <p className="font-mono text-sm uppercase tracking-wider text-muted-foreground select-none">
              No certificates earned yet
            </p>
            <Link to="/">
              <button type="button" className="mt-6 h-12 rounded-full px-8 bg-white text-black font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all text-sm uppercase tracking-wide cursor-pointer">
                Earn your first →
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 animate-fade-rise">
            {certs.map((c: any) => {
              const pct = Math.round((c.score / c.total_questions) * 100);
              const passed = pct >= 70;
              return (
                <div
                  key={c.id}
                  className="liquid-glass rounded-2xl p-5 border border-white/10 shadow-md hover:scale-[1.01] hover:border-white/20 transition-all flex flex-col justify-between h-fit"
                >
                  <div className="flex items-start gap-4">
                    {c.thumbnail_url ? (
                      <img
                        src={c.thumbnail_url}
                        alt=""
                        className="h-20 w-32 shrink-0 border border-white/10 object-cover rounded-xl shadow-sm"
                      />
                    ) : (
                      <div className="h-20 w-32 shrink-0 border border-white/10 bg-white/5 rounded-xl flex items-center justify-center font-mono text-[9px] uppercase tracking-wider text-muted-foreground select-none">
                        No Thumb
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-base font-normal leading-snug text-white select-text" style={{ fontFamily: "'Instrument Serif', serif" }}>
                        {c.video_title}
                      </h3>
                      {c.channel && (
                        <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground select-text">
                          {c.channel}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/5 pt-3 font-mono text-[9px] uppercase tracking-[0.2em] select-none">
                    <div>
                      <div className="text-muted-foreground">Score</div>
                      <div className="mt-1 text-xs text-white">
                        {c.score}/{c.total_questions}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Result</div>
                      <div className={`mt-1 text-xs ${passed ? "text-emerald-400 font-semibold" : "text-rose-400"}`}>
                        {pct}% {passed ? "PASS" : "FAIL"}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Level</div>
                      <div className="mt-1 text-xs text-white capitalize">{c.difficulty}</div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 text-[9px] font-mono uppercase tracking-[0.2em] border-t border-white/5 pt-3 select-none">
                    <span className="text-muted-foreground/60">
                      {new Date(c.created_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
                    </span>
                    <div className="flex items-center gap-3">
                      <Link
                        to="/verify"
                        search={{ id: c.id }}
                        className="underline text-slate-300 hover:text-white transition-colors"
                      >
                        View →
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm("Delete this certificate?")) del.mutate(c.id);
                        }}
                        className="underline text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 relative z-10 w-full mt-auto">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground select-none">
          <span>Certify® © 2026</span>
          <span>1.2</span>
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-6">
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground select-none">
        {label}
      </div>
      <div className="mt-2 text-4xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>{value}</div>
    </div>
  );
}
