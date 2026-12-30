import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import TechBadge from "@/components/TechBadge";
import StatCard from "@/components/StatCard";
import { ArrowRight, ArrowUpRight, Database, Brain, Shield } from "lucide-react";
import profilePhoto from "@/assets/profile.jpeg";

const techStack = [
  "Python", "SQL", "Apache Spark", "PySpark", "Databricks", "AWS",
  "Generative AI", "LLMs", "Cybersecurity", "Ethical Hacking",
];

const featured = [
  {
    icon: Database,
    title: "Data Engineering Internship",
    desc: "100-day intensive bootcamp building production data pipelines, ETL systems, and processing 32M+ rows of real-world data.",
    to: "/internship",
    accent: "primary" as const,
  },
  {
    icon: Brain,
    title: "AI & ML Projects",
    desc: "Multi-agent debate systems, strategic intelligence bots, and gamified learning platforms powered by LLMs.",
    to: "/projects",
    accent: "primary" as const,
  },
  {
    icon: Shield,
    title: "Cybersecurity Research",
    desc: "Penetration testing, digital forensics, network analysis, and vulnerability assessment across diverse platforms.",
    to: "/cybersecurity",
    accent: "secondary" as const,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

const Index = () => (
  <div className="pb-12">
    {/* Hero — the 3D core sits to the right of this copy on wide screens */}
    <section className="relative min-h-screen flex items-center pt-28 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl lg:max-w-[52%]">
          <motion.div {...rise(0)} className="inline-flex items-center gap-3 glass rounded-full pl-1.5 pr-4 py-1.5 mb-8">
            <img
              src={profilePhoto}
              alt="Joshua Marion Henry"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-primary/50"
            />
            <span className="text-sm text-muted-foreground">Chennai, India</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_2px_hsl(var(--primary)/0.8)]" />
          </motion.div>

          <motion.p {...rise(0.08)} className="eyebrow mb-5">
            AI/ML · Data Engineering · Security
          </motion.p>

          <motion.h1 {...rise(0.16)} className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-bold mb-7 leading-[0.98]">
            Joshua Marion <span className="text-gradient-primary">Henry</span>
          </motion.h1>

          <motion.p {...rise(0.26)} className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mb-10">
            Building intelligent data systems at the intersection of AI, large-scale data engineering, and
            security-aware architecture — turning raw data into actionable intelligence.
          </motion.p>

          <motion.div {...rise(0.36)} className="flex flex-wrap gap-4">
            <Link to="/projects" className="btn-primary">
              View Projects <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-ghost">
              Get in Touch <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        aria-hidden
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <span className="relative block w-px h-12 bg-white/10 overflow-hidden">
          <motion.span
            className="absolute left-0 top-0 w-px h-4 bg-primary"
            animate={{ y: [-16, 48] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>

    <div className="container mx-auto px-4">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
        <StatCard value="100+" label="Days of Engineering" />
        <StatCard value="32M+" label="Rows Processed" />
        <StatCard value="50+" label="Engineering Tasks" />
        <StatCard value="10+" label="Projects Built" />
      </div>
    </div>

    {/* Tech stack marquee */}
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mb-24"
    >
      <h2 className="eyebrow text-center mb-6">Core Technologies</h2>
      <div className="marquee py-2">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex gap-3 pr-3">
              {techStack.map((t, i) => (
                <TechBadge key={t} label={t} variant={i >= 8 ? "secondary" : "primary"} size="lg" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.div>

    {/* Featured */}
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
        className="mb-10"
      >
        <p className="eyebrow mb-4">Featured Work</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold">
          Three tracks, <span className="text-gradient-primary">one engineer.</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {featured.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.12, duration: 0.7, ease }}
          >
            <Link to={f.to} className="block surface p-7 card-hover h-full group">
              <div
                className={`inline-flex p-3 rounded-xl mb-6 border ${
                  f.accent === "primary"
                    ? "text-primary bg-primary/10 border-primary/25"
                    : "text-secondary bg-secondary/10 border-secondary/25"
                }`}
              >
                <f.icon size={24} />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {f.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{f.desc}</p>
              <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2.5 transition-all">
                Explore <ArrowRight size={14} />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default Index;
