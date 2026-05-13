import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { celebs } from "@/lib/data";
import { Mic2, Sparkles, Check } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/celebrities")({ component: CelebsPage });

function CelebsPage() {
  const [active, setActive] = useState(celebs[0].id);

  return (
    <div className="min-h-screen">
      <Nav />
      <div className="relative mx-auto max-w-7xl px-6 py-12">
        <div className="orb h-96 w-96 -top-20 left-1/3 bg-primary/30" />

        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">Pick Your Coach</div>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">Choose your <span className="gradient-text">celebrity teacher</span></h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Switch between AI-cloned voices anytime. Same lessons, different vibe.</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {["All", "Cricket", "Bollywood", "Politics", "Tech"].map((c) => (
            <button key={c} className={`rounded-full px-4 py-1.5 text-sm ${c === "All" ? "gradient-brand text-white shadow-glow" : "glass hover:bg-white/5"}`}>{c}</button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_400px]">
          {/* Grid of celebs */}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {celebs.map((c) => {
              const isActive = c.id === active;
              return (
                <button key={c.id} onClick={() => setActive(c.id)} className={`group relative overflow-hidden rounded-2xl text-left transition hover:-translate-y-1 ${isActive ? "ring-glow glow-purple" : "glass-strong"}`}>
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={c.img} alt={c.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" loading="lazy" width={512} height={640} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full glass-strong px-2.5 py-1 text-[10px]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> Voice ready
                  </div>
                  {isActive && (
                    <div className="absolute right-4 top-4 grid h-7 w-7 place-items-center rounded-full gradient-brand">
                      <Check className="h-3.5 w-3.5 text-white" />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <div className="text-xs text-primary">{c.subject}</div>
                    <div className="text-lg font-bold">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.role} · {c.students}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <aside className="glass-strong sticky top-24 h-fit rounded-2xl p-6 ring-glow">
            {(() => {
              const c = celebs.find((x) => x.id === active)!;
              return (
                <>
                  <div className="relative overflow-hidden rounded-xl">
                    <img src={c.img} className="aspect-square w-full object-cover" alt={c.name} loading="lazy" width={400} height={400} />
                  </div>
                  <div className="mt-4 text-xs uppercase tracking-widest text-primary">Now teaching</div>
                  <h3 className="mt-1 text-2xl font-bold">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.role}</p>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center gap-3 rounded-xl glass p-3">
                      <Mic2 className="h-4 w-4 text-primary" />
                      <div className="flex-1 text-xs">Voice clone fidelity</div>
                      <div className="font-bold text-primary">98%</div>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl glass p-3">
                      <Sparkles className="h-4 w-4 text-accent" />
                      <div className="flex-1 text-xs">Avatar render</div>
                      <div className="font-bold text-accent">4K · 60fps</div>
                    </div>
                  </div>

                  <button className="mt-6 w-full rounded-full gradient-brand py-3 font-semibold text-white shadow-glow">
                    Switch to {c.name.split(" ")[0]}
                  </button>
                </>
              );
            })()}
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
