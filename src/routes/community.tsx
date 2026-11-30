import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle, Medal, Plus, Send, Trophy, Users } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/community")({ component: CommunityPage });

type Post = { id: number; title: string; body: string; author: string; replies: number; tag: string };
const starterPosts: Post[] = [
  { id: 1, title: "How did you approach this React challenge?", body: "Share your component design and edge cases with other learners.", author: "Certify learner", replies: 4, tag: "React" },
  { id: 2, title: "Python study group — week one", body: "Post your notes, questions, and the project you built this week.", author: "Study circle", replies: 8, tag: "Python" },
];

function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>(() => {
    try { return JSON.parse(localStorage.getItem("certify_community_posts") || "null") || starterPosts; } catch { return starterPosts; }
  });
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  function addPost(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim() || !body.trim()) { toast.error("Add a title and message first."); return; }
    const next = [{ id: Date.now(), title: title.trim(), body: body.trim(), author: "You", replies: 0, tag: "Discussion" }, ...posts];
    setPosts(next); localStorage.setItem("certify_community_posts", JSON.stringify(next)); setTitle(""); setBody(""); toast.success("Discussion posted.");
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col font-sans text-white" style={{ backgroundColor: "hsl(var(--background))" }}>
      <video autoPlay loop muted playsInline className="absolute inset-0 h-full w-full object-cover pointer-events-none" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4" /><div className="absolute inset-0 bg-slate-950/75 pointer-events-none" />
      <header className="certify-header relative z-10"><nav className="certify-nav mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6"><Link to="/" className="nav-magnetic-item text-3xl text-foreground" style={{ fontFamily: "'Instrument Serif', serif" }}>Certify<sup className="text-xs">®</sup></Link><div className="flex items-center gap-3"><Link to="/paths" className="nav-magnetic-item rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider">Paths</Link><Link to="/coach" className="nav-magnetic-item rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider">Coach</Link></div></nav></header>
      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-6 py-12"><p className="font-mono text-[10px] uppercase tracking-[0.35em] text-emerald-300/80">Certify community</p><h1 className="mt-4 text-5xl leading-none sm:text-7xl" style={{ fontFamily: "'Instrument Serif', serif" }}>Learn together. Show your work.</h1><p className="mt-5 max-w-2xl text-slate-300">Discuss lessons, share answers, review projects, and join weekly challenges.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-12"><section className="space-y-3 lg:col-span-8">{posts.map((post) => <article key={post.id} className="liquid-glass rounded-2xl border border-white/10 p-5"><div className="flex items-start justify-between gap-4"><div><span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-emerald-200">{post.tag}</span><h2 className="mt-4 text-2xl" style={{ fontFamily: "'Instrument Serif', serif" }}>{post.title}</h2></div><MessageCircle className="h-5 w-5 text-muted-foreground" /></div><p className="mt-2 text-sm leading-relaxed text-slate-300">{post.body}</p><div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-wider text-muted-foreground"><span>{post.author}</span><span>{post.replies} replies</span><button type="button" onClick={() => toast.info("Reply threads are ready for the next community update.")} className="ml-auto text-emerald-300">Open discussion →</button></div></article>)}</section>
          <aside className="space-y-4 lg:col-span-4"><form onSubmit={addPost} className="liquid-glass rounded-2xl border border-white/10 p-5"><div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground"><Plus className="h-4 w-4" /> Start a discussion</div><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Discussion title" className="mt-4 h-10 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white outline-none" /><textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Ask, explain, or share your approach…" className="mt-3 min-h-24 w-full rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-white outline-none" /><button className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-emerald-400 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-950"><Send className="h-3.5 w-3.5" /> Post</button></form><div className="liquid-glass rounded-2xl border border-white/10 p-5"><div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground"><Trophy className="h-4 w-4 text-amber-300" /> Weekly challenge</div><h3 className="mt-4 text-2xl" style={{ fontFamily: "'Instrument Serif', serif" }}>Build a learning project</h3><p className="mt-2 text-sm text-slate-300">Submit your project, collect peer reviews, and earn community points.</p><button type="button" onClick={() => toast.success("Challenge saved to your profile.")} className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-amber-300">Join challenge <Medal className="h-4 w-4" /></button></div><div className="liquid-glass rounded-2xl border border-white/10 p-5"><div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground"><Users className="h-4 w-4 text-sky-300" /> Leaderboard</div><div className="mt-4 space-y-2 font-mono text-xs"><div className="flex justify-between"><span>01 · BuildAndLearn</span><span className="text-emerald-300">420 pts</span></div><div className="flex justify-between"><span>02 · CodeWithMe</span><span className="text-emerald-300">360 pts</span></div><div className="flex justify-between"><span>03 · You</span><span className="text-emerald-300">{posts.length * 10} pts</span></div></div></div></aside></div>
      </main>
    </div>
  );
}
