import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function Nav() {
  const links = [
    { to: "/courses", label: "Courses" },
    { to: "/celebrities", label: "Celebrities" },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/admin", label: "Admin" },
  ];
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass-strong border-b border-white/5">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl gradient-brand glow-purple">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">
             UptoSkills<span className="gradient-text">Learning</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm text-muted-foreground transition hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden text-sm text-muted-foreground hover:text-foreground sm:inline">
              Log in
            </Link>
            <Link
              to="/signup"
              className="rounded-full gradient-brand px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:opacity-90"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
