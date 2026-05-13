import { Sparkles, Twitter, Github, Youtube, Instagram } from "lucide-react";

export function Footer() {
  const cols = [
    { title: "Platform", links: ["Courses", "Celebrities", "Pricing", "AI Tools"] },
    { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
    { title: "Resources", links: ["Blog", "Help Center", "Community", "Status"] },
    { title: "Legal", links: ["Terms", "Privacy", "Cookies", "Licenses"] },
  ];
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="orb h-72 w-72 -bottom-20 left-1/2 -translate-x-1/2 bg-primary/40" />
      <div className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-6">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl gradient-brand glow-purple">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold">UptoSkills<span className="gradient-text">Learning</span></span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Learn coding from your favorite AI-cloned celebrities. Built for the next generation of developers.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Github, Youtube, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-xl glass hover:glow-purple">
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="mb-4 text-sm font-semibold">{c.title}</h4>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 UptoSkills Learning. All rights reserved.</p>
         
        </div>
      </div>
    </footer>
  );
}
