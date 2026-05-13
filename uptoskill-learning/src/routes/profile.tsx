import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { courses } from "@/lib/data";
import { Award, Edit3, Flame, Trophy, MapPin, Mail } from "lucide-react";
import c1 from "@/assets/celeb-2.jpg";

export const Route = createFileRoute("/profile")({ component: Profile });

function Profile() {
  return (
    <div className="min-h-screen">
      <Nav />
      <div className="relative mx-auto max-w-6xl px-6 py-10">
        <div className="orb h-72 w-72 -top-10 -right-10 bg-accent/30" />

        <div className="glass-strong relative overflow-hidden rounded-3xl p-8 ring-glow">
          <div className="orb h-64 w-64 -top-20 -left-20 bg-primary/40" />
          <div className="relative flex flex-col items-center gap-6 md:flex-row">
            <div className="relative">
              <div className="absolute -inset-2 rounded-full gradient-brand blur-md opacity-60" />
              <img src={c1} className="relative h-28 w-28 rounded-full object-cover ring-4 ring-background" alt="" width={112} height={112} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold">Mansi Nirwal</h1>
              <p className="text-sm text-muted-foreground">Full-stack engineer · Member since 2025</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground md:justify-start">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> Mumbai, IN</span>
                <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> mansi@celeb.dev</span>
                <span className="flex items-center gap-1 text-primary"><Flame className="h-3 w-3" /> 12 day streak</span>
              </div>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-glow">
              <Edit3 className="h-3.5 w-3.5" /> Edit profile
            </button>
          </div>

          <div className="relative mt-8 grid gap-4 sm:grid-cols-4">
            {[
              { label: "Courses", val: "8" },
              { label: "Hours", val: "127h" },
              { label: "Certificates", val: "4" },
              { label: "Rank", val: "Top 3%" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl glass p-4 text-center">
                <div className="text-2xl font-bold gradient-text">{s.val}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="mb-4 text-xl font-bold">Enrolled courses</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {courses.slice(0, 4).map((c, i) => (
                  <Link to="/learn/$id" params={{ id: c.id }} key={c.id} className="glass-strong rounded-2xl p-4 transition hover:-translate-y-1">
                    <div className="flex gap-3">
                      <img src={c.img} className="h-16 w-16 rounded-xl object-cover" alt="" loading="lazy" width={64} height={64} />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold">{c.title}</div>
                        <div className="text-xs text-muted-foreground">{c.celeb}</div>
                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full gradient-brand" style={{ width: `${20 + i * 20}%` }} />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-xl font-bold">Certificates</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {["Python Fundamentals", "JavaScript Pro", "CSS Maestro", "AI Tools Builder"].map((t) => (
                  <div key={t} className="glass-strong relative overflow-hidden rounded-2xl p-5 ring-glow">
                    <div className="orb h-24 w-24 -bottom-6 -right-6 bg-primary/40" />
                    <Award className="h-5 w-5 text-primary" />
                    <div className="mt-3 font-bold">{t}</div>
                    <div className="text-xs text-muted-foreground">Verified · CelebLearn 2026</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="glass-strong rounded-2xl p-6">
              <h3 className="font-bold">Achievements</h3>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className={`grid aspect-square place-items-center rounded-xl ${i < 5 ? "gradient-brand glow-purple" : "glass"}`}>
                    <Trophy className={`h-5 w-5 ${i < 5 ? "text-white" : "text-muted-foreground/40"}`} />
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-strong rounded-2xl p-6">
              <h3 className="font-bold">Settings</h3>
              <div className="mt-4 space-y-3 text-sm">
                {["Account", "Notifications", "Billing", "Privacy", "API Keys"].map((s) => (
                  <button key={s} className="flex w-full items-center justify-between rounded-lg px-3 py-2 hover:bg-white/5">
                    {s} <span className="text-muted-foreground">›</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
