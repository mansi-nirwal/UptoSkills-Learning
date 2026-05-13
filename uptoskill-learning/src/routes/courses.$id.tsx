import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { courses } from "@/lib/data";
import { Play, Mic2, Star, Clock, Users, Award, Check, BookOpen } from "lucide-react";

export const Route = createFileRoute("/courses/$id")({
  component: CourseDetail,
});

function CourseDetail() {
  const { id } = Route.useParams();
  const course = courses.find((c) => c.id === id) ?? courses[0];

  const curriculum = [
    { mod: "Foundations", lessons: ["Welcome from your coach", "Setup & toolchain", "First program", "Variables & types"] },
    { mod: "Core Concepts", lessons: ["Functions deep dive", "Control flow", "Data structures", "Project: Mini app"] },
    { mod: "Advanced Patterns", lessons: ["Async & promises", "Architecture", "Performance", "Testing"] },
    { mod: "Capstone Project", lessons: ["Spec & design", "Implementation", "Deploy", "Presentation"] },
  ];

  return (
    <div className="min-h-screen">
      <Nav />
      <div className="relative mx-auto max-w-7xl px-6 py-12">
        <div className="orb h-96 w-96 -top-10 right-10 bg-accent/30" />

        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            {/* Video preview */}
            <div className="relative overflow-hidden rounded-3xl ring-glow">
              <img src={course.img} alt={course.title} className="aspect-video w-full object-cover" loading="lazy" width={1280} height={720} />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              <button className="absolute inset-0 grid place-items-center">
                <span className="grid h-20 w-20 place-items-center rounded-full gradient-brand pulse-glow">
                  <Play className="h-7 w-7 fill-white text-white" />
                </span>
              </button>
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full glass-strong px-3 py-1.5 text-xs">
                <Mic2 className="h-3 w-3 text-primary" /> AI Voice Cloned · {course.celeb}
              </div>
            </div>

            {/* Title */}
            <div className="mt-8">
              <div className="text-xs font-semibold uppercase tracking-widest text-primary">{course.tag}</div>
              <h1 className="mt-2 text-4xl font-bold md:text-5xl">{course.title}</h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><Star className="h-4 w-4 fill-primary text-primary" /> {course.rating} (3,402 reviews)</span>
                <span className="flex items-center gap-2"><Users className="h-4 w-4" /> {course.students.toLocaleString()} students</span>
                <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> {course.hours} hours</span>
                <span className="flex items-center gap-2"><Award className="h-4 w-4" /> Certificate</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-8 flex gap-2 border-b border-white/5">
              {["Overview", "Curriculum", "Projects", "Reviews"].map((t, i) => (
                <button key={t} className={`px-5 py-3 text-sm font-medium ${i === 0 ? "border-b-2 border-primary text-foreground" : "text-muted-foreground"}`}>{t}</button>
              ))}
            </div>

            {/* Overview content */}
            <div className="mt-8 space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Step into a cinematic learning experience where {course.celeb} personally guides you through every concept. This course
                blends real production patterns with hands-on capstone projects, all narrated by an AI clone trained on hundreds of hours of source material.
              </p>

              <div className="glass-strong rounded-2xl p-6">
                <h3 className="font-bold">What you'll learn</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {["Master modern syntax", "Build production projects", "Deploy at scale", "Industry interview prep", "AI-assisted workflows", "Career mentorship"].map((p) => (
                    <div key={p} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-primary" /> {p}</div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold">Curriculum</h3>
                <div className="mt-4 space-y-3">
                  {curriculum.map((m, idx) => (
                    <details key={m.mod} open={idx === 0} className="glass rounded-xl p-5">
                      <summary className="flex cursor-pointer items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/15 text-sm font-bold text-primary">{idx + 1}</span>
                          <span className="font-semibold">{m.mod}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{m.lessons.length} lessons</span>
                      </summary>
                      <ul className="mt-4 space-y-2">
                        {m.lessons.map((l) => (
                          <li key={l} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-white/5">
                            <Play className="h-3 w-3 text-primary" /> {l}
                            <span className="ml-auto text-xs text-muted-foreground">12:34</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold">Projects you'll build</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {["Real-time chat app", "AI summarizer", "E-commerce dashboard", "Portfolio site"].map((p) => (
                    <div key={p} className="glass-strong rounded-xl p-5">
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-4 w-4 text-primary" /> <span className="font-semibold">{p}</span>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">Production-grade build with full source code & deployment.</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Side card */}
          <aside className="space-y-4">
            <div className="glass-strong sticky top-24 rounded-2xl p-6 ring-glow">
              <div className="text-3xl font-bold">₹999<span className="text-base font-normal text-muted-foreground">/mo</span></div>
              <div className="text-xs text-muted-foreground">Cancel anytime · 7-day refund</div>
              <Link to="/learn/$id" params={{ id: course.id }} className="mt-5 block w-full rounded-full gradient-brand py-3 text-center font-semibold text-white shadow-glow">
                Enroll Now
              </Link>
              <button className="mt-3 w-full rounded-full glass py-3 text-sm font-semibold">Add to Wishlist</button>

              <div className="mt-6 space-y-3 border-t border-white/5 pt-5 text-sm">
                {[
                  { label: "Lessons", val: "48" },
                  { label: "Projects", val: "6" },
                  { label: "Language", val: "Hindi & EN" },
                  { label: "Certificate", val: "Yes" },
                  { label: "Lifetime", val: "Included" },
                ].map((i) => (
                  <div key={i.label} className="flex justify-between"><span className="text-muted-foreground">{i.label}</span><span className="font-semibold">{i.val}</span></div>
                ))}
              </div>
            </div>

            <div className="glass-strong rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <img src={course.img} className="h-12 w-12 rounded-full object-cover" alt="" loading="lazy" width={48} height={48} />
                <div>
                  <div className="text-xs text-muted-foreground">Instructor</div>
                  <div className="font-bold">{course.celeb}</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Iconic personality reborn as your personal AI tutor — patient, expressive, always available.</p>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
