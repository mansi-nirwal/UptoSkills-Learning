import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { celebs, courses } from "@/lib/data";
import { Users, DollarSign, Video, Activity, MoreHorizontal, ArrowUpRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/admin")({ component: Admin });

function Admin() {
  return (
    <div className="min-h-screen">
      <Nav />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-primary">Control Center</div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          </div>
          <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> All systems operational
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Active users", val: "248,392", trend: "+12.4%", Icon: Users },
            { label: "Monthly revenue", val: "₹4.8 Cr", trend: "+8.1%", Icon: DollarSign },
            { label: "AI generations", val: "1.2M", trend: "+24%", Icon: Sparkles },
            { label: "Watch hours", val: "9.4M", trend: "+5.6%", Icon: Video },
          ].map((s) => (
            <div key={s.label} className="glass-strong relative overflow-hidden rounded-2xl p-5">
              <div className="orb h-24 w-24 -top-4 -right-4 bg-primary/40" />
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15"><s.Icon className="h-4 w-4 text-primary" /></div>
                <div className="inline-flex items-center gap-1 text-xs text-primary"><ArrowUpRight className="h-3 w-3" /> {s.trend}</div>
              </div>
              <div className="mt-4 text-3xl font-bold">{s.val}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="glass-strong rounded-2xl p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Revenue overview</h3>
              <div className="flex gap-1 text-xs">
                {["7D", "1M", "3M", "1Y"].map((t, i) => (
                  <button key={t} className={`rounded-full px-3 py-1 ${i === 1 ? "gradient-brand text-white" : "text-muted-foreground hover:bg-white/5"}`}>{t}</button>
                ))}
              </div>
            </div>
            <div className="mt-6 flex h-56 items-end gap-2">
              {[40, 65, 50, 80, 60, 90, 75, 95, 70, 88, 100, 82].map((h, i) => (
                <div key={i} className="relative flex-1 rounded-t-md bg-gradient-to-t from-primary/30 to-primary" style={{ height: `${h}%` }}>
                  {i === 10 && <div className="absolute -top-7 left-1/2 -translate-x-1/2 rounded glass-strong px-2 py-0.5 text-[10px]">₹52L</div>}
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between text-[10px] text-muted-foreground">
              {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map(m => <span key={m}>{m}</span>)}
            </div>
          </div>

          <div className="glass-strong rounded-2xl p-6">
            <h3 className="font-bold">AI generation</h3>
            <div className="mt-4 grid place-items-center">
              <div className="relative h-40 w-40">
                <div className="absolute inset-0 rounded-full" style={{ background: "conic-gradient(oklch(0.6 0.28 295) 0 65%, oklch(0.75 0.18 220) 65% 88%, oklch(0.3 0.05 270) 88%)" }} />
                <div className="absolute inset-3 grid place-items-center rounded-full bg-background">
                  <div className="text-center">
                    <div className="text-2xl font-bold">88%</div>
                    <div className="text-[10px] text-muted-foreground">capacity</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-xs">
              <div className="flex items-center justify-between"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" /> Voice</span><span>65%</span></div>
              <div className="flex items-center justify-between"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-accent" /> Avatar</span><span>23%</span></div>
              <div className="flex items-center justify-between"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-white/30" /> Idle</span><span>12%</span></div>
            </div>
          </div>
        </div>

        {/* Tables row */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="glass-strong rounded-2xl p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Recent students</h3>
              <button className="text-xs text-muted-foreground">View all</button>
            </div>
            <table className="mt-4 w-full text-sm">
              <thead className="text-xs text-muted-foreground">
                <tr className="border-b border-white/5">
                  {["Name", "Course", "Progress", "Status", ""].map((h) => <th key={h} className="px-2 py-3 text-left font-normal">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { n: "Aarav Mehta", c: "Python Mastery", p: 78, s: "Active" },
                  { n: "Priya Shah", c: "React Pro", p: 42, s: "Active" },
                  { n: "Rahul Iyer", c: "AI Tools", p: 95, s: "Completed" },
                  { n: "Neha Kapoor", c: "MERN Stack", p: 12, s: "New" },
                ].map((r) => (
                  <tr key={r.n} className="border-b border-white/5">
                    <td className="px-2 py-3 font-medium">{r.n}</td>
                    <td className="px-2 py-3 text-muted-foreground">{r.c}</td>
                    <td className="px-2 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10"><div className="h-full gradient-brand" style={{ width: `${r.p}%` }} /></div>
                        <span className="text-xs text-muted-foreground">{r.p}%</span>
                      </div>
                    </td>
                    <td className="px-2 py-3"><span className="rounded-full bg-primary/15 px-2 py-0.5 text-xs text-primary">{r.s}</span></td>
                    <td className="px-2 py-3"><MoreHorizontal className="h-4 w-4 text-muted-foreground" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="glass-strong rounded-2xl p-6">
            <h3 className="font-bold">Celebrities</h3>
            <div className="mt-4 space-y-3">
              {celebs.map((c) => (
                <div key={c.id} className="flex items-center gap-3">
                  <img src={c.img} className="h-9 w-9 rounded-full object-cover" alt="" loading="lazy" width={36} height={36} />
                  <div className="flex-1 min-w-0">
                    <div className="truncate text-sm font-semibold">{c.name}</div>
                    <div className="text-[10px] text-muted-foreground">{c.students} students</div>
                  </div>
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] text-primary">Live</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
