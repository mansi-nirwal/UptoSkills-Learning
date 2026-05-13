import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { courses } from "@/lib/data";
import { Play, Pause, SkipForward, Volume2, Maximize, Settings, Send, Sparkles, FileText, MessageCircle, BookOpen, Check, ChevronRight } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/learn/$id")({
  component: LearnPage,
});

function LearnPage() {
  const { id } = Route.useParams();
  const course = courses.find((c) => c.id === id) ?? courses[0];
  const [tab, setTab] = useState("ai");

  const modules = [
    { name: "Foundations", lessons: [{ t: "Welcome", d: "4:21", done: true }, { t: "Setup", d: "8:12", done: true }, { t: "First program", d: "12:04", active: true }, { t: "Variables", d: "15:22" }] },
    { name: "Core Concepts", lessons: [{ t: "Functions", d: "18:30" }, { t: "Control flow", d: "14:11" }, { t: "Project", d: "22:09" }] },
    { name: "Advanced", lessons: [{ t: "Async", d: "16:50" }, { t: "Performance", d: "20:11" }] },
  ];

  return (
    <div className="min-h-screen">
      <Nav />
      <div className="mx-auto grid max-w-[1600px] gap-4 px-4 py-4 lg:grid-cols-[300px_1fr_360px]">
        {/* Curriculum sidebar */}
        <aside className="glass-strong rounded-2xl p-5 lg:max-h-[calc(100vh-100px)] lg:overflow-y-auto">
          <div className="text-xs uppercase tracking-widest text-primary">Course</div>
          <h2 className="mt-1 text-lg font-bold">{course.title}</h2>
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-2/5 gradient-brand" /></div>
            42%
          </div>
          <div className="mt-6 space-y-4">
            {modules.map((m, i) => (
              <div key={m.name}>
                <div className="mb-2 text-xs font-semibold text-muted-foreground">MODULE {i + 1} · {m.name}</div>
                <div className="space-y-1">
                  {m.lessons.map((l) => (
                    <button key={l.t} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${l.active ? "bg-primary/15 text-primary" : "hover:bg-white/5"}`}>
                      <span className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${l.done ? "gradient-brand text-white" : l.active ? "bg-primary text-white" : "bg-white/10"}`}>
                        {l.done ? <Check className="h-3 w-3" /> : l.active ? <Play className="h-2.5 w-2.5 fill-white" /> : ""}
                      </span>
                      <span className="flex-1 truncate">{l.t}</span>
                      <span className="text-[10px] text-muted-foreground">{l.d}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Player */}
        <main>
          <div className="relative overflow-hidden rounded-2xl ring-glow">
            <img src={course.img} className="aspect-video w-full object-cover" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full glass-strong px-3 py-1.5 text-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> AI Voice · {course.celeb}
            </div>

            {/* Controls */}
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="mb-3 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/3 gradient-brand" />
              </div>
              <div className="flex items-center gap-4 text-white">
                <button className="grid h-10 w-10 place-items-center rounded-full gradient-brand"><Play className="h-4 w-4 fill-white" /></button>
                <SkipForward className="h-4 w-4 cursor-pointer opacity-70" />
                <Volume2 className="h-4 w-4 cursor-pointer opacity-70" />
                <span className="text-xs">04:12 / 12:04</span>
                <div className="ml-auto flex items-center gap-3">
                  <Settings className="h-4 w-4 cursor-pointer opacity-70" />
                  <Maximize className="h-4 w-4 cursor-pointer opacity-70" />
                </div>
              </div>
            </div>
          </div>

          {/* Lesson info */}
          <div className="mt-5 flex items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-primary">Lesson 3 · Module 1</div>
              <h1 className="mt-1 text-2xl font-bold">Your first program</h1>
              <p className="mt-2 text-sm text-muted-foreground">Write & run your first script with {course.celeb} as your guide.</p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-full gradient-brand px-5 py-2.5 text-sm font-semibold text-white shadow-glow">
              Next lesson <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="mt-6 flex gap-2 border-b border-white/5">
            {[
              { id: "notes", label: "Notes", Icon: FileText },
              { id: "qa", label: "Q&A", Icon: MessageCircle },
              { id: "res", label: "Resources", Icon: BookOpen },
            ].map((t) => (
              <button key={t.id} className="flex items-center gap-2 px-5 py-3 text-sm font-medium text-muted-foreground hover:text-foreground">
                <t.Icon className="h-4 w-4" /> {t.label}
              </button>
            ))}
          </div>
          <div className="glass-strong mt-4 rounded-2xl p-6 text-sm text-muted-foreground">
            "Aaj hum apna pehla program likhenge. Type karo: <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-foreground">print('Hello CelebLearn')</span>"
          </div>
        </main>

        {/* AI Assistant */}
        <aside className="glass-strong flex flex-col rounded-2xl p-5 lg:max-h-[calc(100vh-100px)]">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full gradient-brand pulse-glow">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="font-bold">AI Coach</div>
              <div className="text-xs text-muted-foreground">Powered by neural tutor</div>
            </div>
          </div>

          <div className="mt-5 flex-1 space-y-4 overflow-y-auto">
            {[
              { from: "ai", text: "Hi! I'm your AI assistant. Ask me anything about this lesson." },
              { from: "me", text: "What does print() actually do under the hood?" },
              { from: "ai", text: "Great question! print() invokes Python's I/O system, sending bytes to standard output. Want a deeper dive?" },
            ].map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : ""}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.from === "me" ? "gradient-brand text-white" : "glass"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-full glass px-4 py-2">
            <input placeholder="Ask your AI coach…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
            <button className="grid h-8 w-8 place-items-center rounded-full gradient-brand"><Send className="h-3.5 w-3.5 text-white" /></button>
          </div>
        </aside>
      </div>
    </div>
  );
}
