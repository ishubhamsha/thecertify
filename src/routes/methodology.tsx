import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BadgeCheck, BookOpenCheck, Code2, Fingerprint, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/methodology")({
  component: MethodologyPage,
});

const stages = [
  {
    icon: BookOpenCheck,
    number: "01",
    title: "Content screening",
    body: "Each submitted YouTube transcript is screened for educational value before a certification path is opened. Entertainment-only content is excluded.",
  },
  {
    icon: Code2,
    number: "02",
    title: "Adaptive assessment",
    body: "Questions are generated from the selected learning material and difficulty level. Coding topics can receive practical programming challenges.",
  },
  {
    icon: BadgeCheck,
    number: "03",
    title: "Passing standard",
    body: "A certificate requires at least 70% on the assessment. The certificate records the score, question count, difficulty, and assessment type.",
  },
  {
    icon: Fingerprint,
    number: "04",
    title: "Evidence layer",
    body: "Expert learners can attach a public GitHub repository or live project. This gives reviewers evidence beyond a quiz result.",
  },
];

function MethodologyPage() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col font-sans text-white" style={{ backgroundColor: "hsl(var(--background))" }}>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
      />
      <div className="absolute inset-0 bg-slate-950/70 pointer-events-none" />

      <header className="certify-header relative z-10">
        <nav className="certify-nav mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <Link to="/" className="nav-magnetic-item text-3xl tracking-tight text-foreground" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Certify<sup className="text-xs">®</sup>
          </Link>
          <div className="flex items-center gap-5">
            <Link to="/verify" search={{ id: "" }} className="nav-magnetic-item hidden text-xs uppercase tracking-wider text-muted-foreground hover:text-white sm:inline-flex">
              Verify Cert
            </Link>
            <Link to="/" className="nav-magnetic-item rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-white hover:bg-white/15">
              Start learning
            </Link>
          </div>
        </nav>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-6 py-12 sm:py-16">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Certify
        </Link>

        <section className="max-w-3xl animate-fade-rise">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-emerald-300/80">Public issuer methodology</p>
          <h1 className="mt-4 text-5xl leading-[0.98] text-white sm:text-7xl" style={{ fontFamily: "'Instrument Serif', serif" }}>
            How Certify evaluates a skill.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
            Certify turns educational video material into a verifiable learning record. Every certificate is tied to a source, an assessment result, and a public verification ID.
          </p>
        </section>

        <section className="mt-12 grid gap-4 md:grid-cols-2">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <article key={stage.number} className="liquid-glass rounded-2xl border border-white/10 p-6 animate-fade-rise">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-muted-foreground">{stage.number}</span>
                </div>
                <h2 className="mt-6 text-2xl text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>{stage.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{stage.body}</p>
              </article>
            );
          })}
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="liquid-glass rounded-2xl border border-white/10 p-6 lg:col-span-2">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-300/80">
              <ShieldCheck className="h-4 w-4" /> What a verifier can see
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {["Learner name", "Source video", "Skills and topics", "Score and pass status", "Difficulty level", "Assessment type", "Question count", "Project evidence when submitted"].map((item) => (
                <div key={item} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-slate-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> {item}
                </div>
              ))}
            </div>
          </div>
          <div className="liquid-glass rounded-2xl border border-white/10 p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Important context</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              A Certify credential verifies completion of Certify's assessment process. It is not a university degree, professional license, or guarantee of employment.
            </p>
            <Link to="/verify" search={{ id: "" }} className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-black hover:scale-[1.02]">
              Verify a certificate →
            </Link>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>Certify® © 2026</span>
          <span>Issuer methodology</span>
        </div>
      </footer>
    </div>
  );
}
