import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { courses, categories } from "@/lib/data";
import { Search, SlidersHorizontal, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/courses")({
  component: CoursesPage,
  head: () => ({ meta: [{ title: "All Courses · CelebLearn" }] }),
});

function CoursesPage() {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? courses : courses.filter((c) => c.tag === cat);

  return (
    <div className="min-h-screen">
      <Nav />
      <div className="relative mx-auto max-w-7xl px-6 py-12">
        <div className="orb h-96 w-96 -top-20 -left-20 bg-primary/30" />
        <h1 className="text-4xl font-bold md:text-5xl">All <span className="gradient-text">Courses</span></h1>
        <p className="mt-3 text-muted-foreground">Hand-picked learning paths taught by AI celebrities.</p>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
          <div className="glass-strong flex flex-1 items-center gap-3 rounded-full px-5 py-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input placeholder="Search courses, topics, instructors…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
            <kbd className="rounded bg-white/10 px-2 py-0.5 text-[10px]">⌘K</kbd>
          </div>
          <button className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm">
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="glass-strong h-fit space-y-6 rounded-2xl p-6">
            <FilterGroup title="Category" items={categories} active={cat} onClick={setCat} />
            <FilterGroup title="Level" items={["Beginner", "Intermediate", "Advanced"]} />
            <FilterGroup title="Duration" items={["< 10 hrs", "10–30 hrs", "30+ hrs"]} />
            <FilterGroup title="Instructor" items={["Sachin", "Virat", "Salman", "Hardik", "Modi"]} />
          </aside>

          {/* Grid */}
          <div>
            <div className="mb-6 flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm transition ${cat === c ? "gradient-brand text-white shadow-glow" : "glass hover:bg-white/5"}`}>
                  {c}
                </button>
              ))}
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((co) => (
                <Link to="/courses/$id" params={{ id: co.id }} key={co.id} className="group relative overflow-hidden rounded-2xl glass-strong transition hover:-translate-y-1 hover:glow-purple">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={co.img} alt={co.title} loading="lazy" width={512} height={320} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 to-transparent" />
                    <div className="absolute left-3 top-3 rounded-full glass px-2.5 py-1 text-[10px] font-semibold">{co.tag}</div>
                    <div className="absolute right-3 top-3 rounded-full gradient-brand px-2.5 py-1 text-[10px] font-bold text-white">AI VOICE</div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold leading-snug">{co.title}</h3>
                    <div className="mt-2 text-xs text-muted-foreground">by <span className="font-semibold text-foreground">{co.celeb}</span></div>
                    <div className="mt-3 flex items-center gap-2 text-xs">
                      <span className="rounded-full bg-primary/15 px-2 py-0.5 text-primary">{co.level}</span>
                      <span className="text-muted-foreground">{co.hours}h · {co.students.toLocaleString()} students</span>
                      <span className="ml-auto flex items-center gap-1"><Star className="h-3 w-3 fill-primary text-primary" /> {co.rating}</span>
                    </div>
                    <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/5">
                      <div className="h-full gradient-brand" style={{ width: `${30 + (co.rating - 4.5) * 100}%` }} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-10 flex items-center justify-center gap-2">
              <button className="grid h-10 w-10 place-items-center rounded-full glass"><ChevronLeft className="h-4 w-4" /></button>
              {[1, 2, 3, "…", 8].map((p, i) => (
                <button key={i} className={`h-10 min-w-10 rounded-full px-3 text-sm ${p === 1 ? "gradient-brand text-white shadow-glow" : "glass hover:bg-white/5"}`}>{p}</button>
              ))}
              <button className="grid h-10 w-10 place-items-center rounded-full glass"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function FilterGroup({ title, items, active, onClick }: { title: string; items: string[]; active?: string; onClick?: (v: string) => void }) {
  return (
    <div>
      <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</div>
      <div className="space-y-2">
        {items.map((i) => (
          <button key={i} onClick={() => onClick?.(i)} className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${active === i ? "bg-primary/15 text-primary" : "hover:bg-white/5"}`}>
            <span>{i}</span>
            <span className="text-xs text-muted-foreground">{Math.floor(Math.random() * 24) + 4}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
