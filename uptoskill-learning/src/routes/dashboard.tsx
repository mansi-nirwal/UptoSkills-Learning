import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { courses, celebs } from "@/lib/data";
import { Home, BookOpen, Award, Trophy, Settings, BarChart3, Play, Flame, Clock, Star, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/dashboard")({ component: Dashboard });

function Dashboard() {
  return (
    <div className="min-h-screen">
      <Nav />
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="glass-strong h-fit rounded-2xl p-5">
          <div className="space-y-1">
            {[
              { Icon: Home, label: "Overview", active: true },
              { Icon: BookOpen, label: "My Courses" },
              { Icon: BarChart3, label: "Progress" },
              { Icon: Award, label: "Certificates" },
              { Icon: Trophy, label: "Achievements" },
              { Icon: Clock, label: "History" },
              { Icon: Settings, label: "Settings" },
            ].map((i) => (
              <button key={i.label} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${i.active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-white/5"}`}>
                <i.Icon className="h-4 w-4" /> {i.label}
              </button>
            ))}
          </div>
        </aside>

        <main className="space-y-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm text-muted-foreground">Welcome back,</div>
              <h1 className="text-3xl font-bold">Mansi Nirwal</h1>
            </div>
            <div className="glass-strong inline-flex items-center gap-3 rounded-full px-5 py-2.5">
              <Flame className="h-4 w-4 text-primary" />
              <span className="text-sm"><span className="font-bold">12</span> day streak</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Courses enrolled", val: "8", icon: BookOpen, trend: "+2" },
              { label: "Hours learned", val: "127h", icon: Clock, trend: "+12h" },
              { label: "Certificates", val: "4", icon: Award, trend: "+1" },
              { label: "Avg score", val: "94%", icon: TrendingUp, trend: "+3%" },
            ].map((s) => (
              <div key={s.label} className="glass-strong relative overflow-hidden rounded-2xl p-5">
                <div className="orb h-24 w-24 -bottom-6 -right-6 bg-primary/40" />
                <div className="flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15"><s.icon className="h-4 w-4 text-primary" /></div>
                  <span className="text-xs text-primary">{s.trend}</span>
                </div>
                <div className="mt-4 text-3xl font-bold">{s.val}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Continue learning */}
          <div>
            <h2 className="mb-4 text-xl font-bold">Continue learning</h2>
            <div className="grid gap-5 md:grid-cols-3">
              {courses.slice(0, 3).map((c, i) => (
                <Link to="/learn/$id" params={{ id: c.id }} key={c.id} className="group glass-strong overflow-hidden rounded-2xl transition hover:-translate-y-1">
                  <div className="relative aspect-video overflow-hidden">
                    <img src={c.img} alt="" className="h-full w-full object-cover transition group-hover:scale-110" loading="lazy" width={400} height={225} />
                    <div className="absolute inset-0 grid place-items-center bg-background/40">
                      <span className="grid h-14 w-14 place-items-center rounded-full gradient-brand pulse-glow"><Play className="h-5 w-5 fill-white text-white" /></span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold">{c.title}</h3>
                    <div className="mt-1 text-xs text-muted-foreground">by {c.celeb}</div>
                    <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full gradient-brand" style={{ width: `${30 + i * 25}%` }} />
                    </div>
                    <div className="mt-2 text-xs text-muted-foreground">{30 + i * 25}% complete</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Two-col: Recommended + Achievements */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="mb-4 text-xl font-bold">Recommended for you</h2>
              <div className="space-y-3">
                {courses.slice(3, 6).map((c) => (
                  <div key={c.id} className="glass-strong flex items-center gap-4 rounded-xl p-4">
                    <img src={c.img} className="h-16 w-16 rounded-lg object-cover" alt="" loading="lazy" width={64} height={64} />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold truncate">{c.title}</div>
                      <div className="text-xs text-muted-foreground">{c.celeb} · {c.hours}h</div>
                    </div>
                    <div className="hidden items-center gap-1 text-xs sm:flex"><Star className="h-3 w-3 fill-primary text-primary" /> {c.rating}</div>
                    <Link to="/courses/$id" params={{ id: c.id }} className="rounded-full gradient-brand px-4 py-2 text-xs font-semibold text-white">Enroll</Link>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-4 text-xl font-bold">Achievements</h2>
              <div className="glass-strong space-y-4 rounded-2xl p-5">
                {[
                  { t: "First Steps", d: "Completed your first lesson" },
                  { t: "Marathon Runner", d: "10 hours in a week" },
                  { t: "Code Maestro", d: "5 projects shipped" },
                ].map((a) => (
                  <div key={a.t} className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-xl gradient-brand glow-purple">
                      <Trophy className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">{a.t}</div>
                      <div className="text-xs text-muted-foreground">{a.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
