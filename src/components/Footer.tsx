import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/Jomaxsoec" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/joshua-henry2003" },
  { icon: Mail, label: "Email", href: "mailto:joshuamarionh0203@gmail.com" },
];

const Footer = () => (
  <footer className="relative mt-24">
    <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    <div className="container mx-auto px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="text-center sm:text-left">
        <div className="font-display text-lg font-bold text-gradient-primary">Joshua Marion Henry</div>
        <div className="text-muted-foreground text-sm mt-1">
          © {new Date().getFullYear()} · AI/ML · Data Engineering · Security
        </div>
      </div>
      <div className="flex gap-2">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={s.label}
            className="p-3 rounded-full border border-white/10 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-colors"
          >
            <s.icon size={18} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
