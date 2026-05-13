import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Mail, Lock, ArrowRight } from "lucide-react";
import hero from "@/assets/hero-celebs.jpg";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  return <AuthShell mode="login" />;
}

export function AuthShell({ mode }: { mode: "login" | "signup" }) {
  const isLogin = mode === "login";
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <img src={hero} className="absolute inset-0 h-full w-full object-cover" alt="" />
        <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/50 to-transparent" />
        <div className="orb h-96 w-96 top-20 -left-20 bg-primary/40" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl gradient-brand glow-purple"><Sparkles className="h-4 w-4 text-white" /></div>
            <span className="text-lg font-bold">UptoSkills<span className="gradient-text">Learning</span></span>
          </Link>
          <div>
            <h2 className="text-4xl font-bold leading-tight">Cinematic learning, <br /><span className="gradient-text">superhuman teachers.</span></h2>
            <p className="mt-4 max-w-md text-muted-foreground">Join 200K+ learners mastering code with AI-cloned celebrities.</p>
          </div>
        </div>
      </div>

      <div className="relative grid place-items-center px-6 py-16">
        <div className="orb h-72 w-72 top-10 right-10 bg-accent/30 lg:hidden" />
        <div className="w-full max-w-sm">
          <div className="text-xs uppercase tracking-widest text-primary">{isLogin ? "Welcome back" : "Get started"}</div>
          <h1 className="mt-2 text-3xl font-bold">{isLogin ? "Sign in to UptoSkills Learning" : "Create your account"}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{isLogin ? "Pick up where you left off." : "Free forever for the first 3 lessons."}</p>

          <div className="mt-8 space-y-3">
            <button className="flex w-full items-center justify-center gap-3 rounded-full glass py-3 text-sm font-semibold hover:bg-white/5">
              <span className="text-base">G</span> Continue with Google
            </button>
            <button className="flex w-full items-center justify-center gap-3 rounded-full glass py-3 text-sm font-semibold hover:bg-white/5">
              <span className="text-base"></span> Continue with Apple
            </button>
          </div>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-white/10" /> or <div className="h-px flex-1 bg-white/10" />
          </div>

          <form className="space-y-4">
            {!isLogin && (
              <Field label="Full name" type="text" placeholder="Mansi Nirwal" />
            )}
            <Field label="Email" type="email" placeholder="you@celeb.dev" Icon={Mail} />
            <Field label="Password" type="password" placeholder="••••••••" Icon={Lock} />

            <button type="button" className="group flex w-full items-center justify-center gap-2 rounded-full gradient-brand py-3 font-semibold text-white shadow-glow">
              {isLogin ? "Sign in" : "Create account"} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isLogin ? "New here?" : "Already a member?"}{" "}
            <Link to={isLogin ? "/signup" : "/login"} className="font-semibold text-primary">
              {isLogin ? "Create account" : "Sign in"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ label, type, placeholder, Icon }: { label: string; type: string; placeholder: string; Icon?: any }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      <div className="glass flex items-center gap-3 rounded-xl px-4 py-3 focus-within:ring-glow">
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
        <input type={type} placeholder={placeholder} className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/60" />
      </div>
    </div>
  );
}
