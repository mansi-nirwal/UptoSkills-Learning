import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { celebs, courses } from "@/lib/data";
import hero from "@/assets/hero-celebs.jpg";
import { ArrowRight, Play, Sparkles, Mic2, Brain, Video, Star, Check, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="orb h-[500px] w-[500px] -top-40 -left-40 bg-primary/40" />
        <div className="orb h-[600px] w-[600px] -top-20 -right-40 bg-accent/30" />

        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/20 text-primary">
                  <Sparkles className="h-3 w-3" />
                </span>
                AI Voice Cloning · Now in Hindi & English
              </div>
              <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
                Learn From Your <br />
                <span className="gradient-text">Favorite Celebrities</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                Sachin teaches you Python. Virat coaches your JavaScript. Modi guides AI.
                The world's most cinematic learning platform — powered by neural voice cloning.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/courses" className="group inline-flex items-center gap-2 rounded-full gradient-brand px-7 py-3.5 font-semibold text-white shadow-glow transition hover:opacity-90">
                  Start Learning <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
                <Link to="/celebrities" className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-semibold hover:bg-white/5">
                  <Play className="h-4 w-4" /> Watch Demo
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {celebs.slice(0, 4).map((c) => (
                    <img key={c.id} src={c.img} alt={c.name} className="h-10 w-10 rounded-full border-2 border-background object-cover" loading="lazy" width={40} height={40} />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-semibold">200K+ students</div>
                  <div className="text-muted-foreground">already learning today</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-6 rounded-[2rem] gradient-brand opacity-30 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] ring-glow">
                <img src={hero} alt="AI celebrity teachers" className="w-full" width={1536} height={1024} />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between glass-strong rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-full gradient-brand pulse-glow">
                      <Mic2 className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">AI Voice Active</div>
                      <div className="text-xs text-muted-foreground">Streaming neural audio</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(20)].map((_, i) => (
                      <span key={i} className="block w-0.5 rounded-full bg-primary/70" style={{ height: `${8 + Math.random() * 22}px` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trusted */}
          <div className="mt-24 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-70">
            {["Google", "Microsoft", "Meta", "OpenAI", "Stripe", "Vercel"].map((b) => (
              <span key={b} className="text-xl font-bold tracking-tight text-muted-foreground">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured celebrities */}
      <Section eyebrow="Your AI Faculty" title={<>Iconic teachers, <span className="gradient-text">infinite patience</span></>}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {celebs.map((c) => (
            <Link to="/celebrities" key={c.id} className="group relative overflow-hidden rounded-2xl glass-strong transition hover:-translate-y-1 hover:glow-purple">
              <div className="aspect-[3/4] overflow-hidden">
                <img src={c.img} alt={c.name} loading="lazy" width={512} height={640} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/80 to-transparent p-4">
                <div className="text-xs text-primary">{c.subject}</div>
                <div className="font-bold">{c.name}</div>
                <div className="text-xs text-muted-foreground">{c.students} students</div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Popular courses */}
      <Section eyebrow="Popular Courses" title={<>Built for the <span className="gradient-text">next generation</span></>}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 6).map((co) => (
            <CourseCard key={co.id} course={co} />
          ))}
        </div>
      </Section>

      {/* AI features */}
      <Section eyebrow="AI Features" title={<>A <span className="gradient-text">superintelligent</span> classroom</>}>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { Icon: Mic2, title: "Voice Cloning", desc: "Hear your favorite celebrity teach in their actual voice — Hindi or English." },
            { Icon: Brain, title: "Adaptive AI Tutor", desc: "Personalized lessons that understand your skill level and learning pace." },
            { Icon: Video, title: "Cinematic Lessons", desc: "Studio-grade video, real-time captions, and immersive UI for deep focus." },
          ].map((f) => (
            <div key={f.title} className="glass-strong group relative overflow-hidden rounded-2xl p-7 transition hover:-translate-y-1">
              <div className="grid h-12 w-12 place-items-center rounded-xl gradient-brand glow-purple">
                <f.Icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              <div className="orb h-32 w-32 -bottom-10 -right-10 bg-primary/40" />
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section eyebrow="Testimonials" title={<>Loved by <span className="gradient-text">1M+ learners</span></>}>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: "Aarav M.", role: "Backend Engineer", text: "Sachin sir teaching Python made loops finally click. Surreal experience." },
            { name: "Priya S.", role: "Product Designer", text: "Salman bhai breaking down CSS grids with desi swag is pure cinema." },
            { name: "Rahul K.", role: "Founder", text: "Modi ji on AI tools opened my mind. CelebLearn is the future." },
          ].map((t) => (
            <div key={t.name} className="glass-strong rounded-2xl p-6">
              <div className="flex gap-1 text-primary">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-primary" />)}</div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">"{t.text}"</p>
              <div className="mt-6">
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section eyebrow="Pricing" title={<>Simple, <span className="gradient-text">cinematic</span> pricing</>}>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { name: "Starter", price: "₹0", desc: "Try the platform", features: ["3 free lessons", "Community access", "Basic AI tutor"] },
            { name: "Pro", price: "₹999", desc: "For serious learners", features: ["All courses", "Voice cloning", "Live AI tutor", "Certificates"], featured: true },
            { name: "Studio", price: "₹2,999", desc: "Career accelerator", features: ["1-on-1 mentor sessions", "Project reviews", "Job matching", "Priority support"] },
          ].map((p) => (
            <div key={p.name} className={`relative rounded-2xl p-8 ${p.featured ? "glass-strong ring-glow" : "glass"}`}>
              {p.featured && <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full gradient-brand px-3 py-1 text-xs font-bold text-white">MOST POPULAR</div>}
              <div className="text-sm text-muted-foreground">{p.name}</div>
              <div className="mt-2 text-4xl font-bold">{p.price}<span className="text-base font-normal text-muted-foreground">/mo</span></div>
              <div className="mt-1 text-sm text-muted-foreground">{p.desc}</div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/20 text-primary"><Check className="h-3 w-3" /></span>
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`mt-8 w-full rounded-full py-3 text-sm font-semibold ${p.featured ? "gradient-brand text-white shadow-glow" : "glass hover:bg-white/5"}`}>
                Choose {p.name}
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section eyebrow="FAQ" title={<>Frequently <span className="gradient-text">asked</span></>}>
        <div className="mx-auto max-w-3xl space-y-4">
          {[
            { q: "Are these the real celebrities teaching?", a: "We use AI voice cloning and avatar tech with full licensing. The voices and likeness are simulated for educational delivery." },
            { q: "Which languages are supported?", a: "Hindi and English currently. Tamil and Telugu coming Q2 2026." },
            { q: "Do I get a certificate?", a: "Yes — every Pro and Studio course ships with a verifiable cinematic certificate." },
            { q: "Can I switch celebrities mid-course?", a: "Absolutely. Hot-swap your teacher anytime from the player." },
          ].map((f) => (
            <details key={f.q} className="group glass-strong rounded-2xl p-6">
              <summary className="flex cursor-pointer items-center justify-between font-semibold">
                {f.q}
                <ChevronRight className="h-4 w-4 transition group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="px-6 pb-32">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl glass-strong p-12 text-center ring-glow">
          <div className="orb h-72 w-72 -top-10 left-1/4 bg-primary/40" />
          <div className="orb h-72 w-72 -bottom-10 right-1/4 bg-accent/40" />
          <h2 className="relative text-4xl font-bold md:text-5xl">Your celebrity coach is <span className="gradient-text">waiting</span>.</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-muted-foreground">Join over a million learners building skills with the icons they look up to.</p>
          <Link to="/signup" className="relative mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-8 py-4 font-semibold text-white shadow-glow">
            Get Started Free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Section({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-20">
      <div className="mb-12 flex items-end justify-between gap-6">
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</div>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

function CourseCard({ course }: { course: typeof courses[number] }) {
  return (
    <Link to="/courses/$id" params={{ id: course.id }} className="group relative overflow-hidden rounded-2xl glass-strong transition hover:-translate-y-1 hover:glow-purple">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={course.img} alt={course.title} loading="lazy" width={512} height={320} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent" />
        <div className="absolute left-3 top-3 rounded-full glass px-2.5 py-1 text-[10px] font-semibold">{course.tag}</div>
        <div className="absolute right-3 top-3 rounded-full gradient-brand px-2.5 py-1 text-[10px] font-bold text-white">AI VOICE</div>
        <div className="absolute bottom-3 left-3 text-xs text-muted-foreground">by <span className="font-semibold text-foreground">{course.celeb}</span></div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-primary/15 px-2 py-0.5 text-primary">{course.level}</span>
          <span>{course.hours}h</span>
          <span className="ml-auto flex items-center gap-1 text-foreground"><Star className="h-3 w-3 fill-primary text-primary" /> {course.rating}</span>
        </div>
        <h3 className="mt-3 font-bold leading-snug">{course.title}</h3>
      </div>
    </Link>
  );
}
