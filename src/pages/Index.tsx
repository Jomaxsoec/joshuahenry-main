import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import TechBadge from "@/components/TechBadge";
import StatCard from "@/components/StatCard";
import { ArrowRight, Database, Brain, Shield } from "lucide-react";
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

const Index = () => (
  <div className="min-h-screen pt-24 pb-12">
    <div className="container mx-auto px-4">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, type: "spring" }}
        className="grid md:grid-cols-[1fr_auto] gap-10 items-center mb-16"
      >
        <div className="max-w-3xl">
          <p className="text-primary font-display font-medium mb-3 tracking-wide text-sm uppercase">Portfolio</p>
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Joshua Marion{" "}
            <span className="text-gradient-primary">Henry</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-display mb-4">
            AI/ML Engineer · Data Engineer · Cybersecurity Enthusiast
          </p>
          <p className="text-muted-foreground leading-relaxed max-w-2xl mb-8">
            Building intelligent data systems at the intersection of AI, large-scale data engineering, and security-aware architecture. Passionate about transforming raw data into actionable intelligence through scalable pipelines and cutting-edge AI technologies.
          </p>
          <Link
            to="/internship"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-display font-medium hover:opacity-90 transition-opacity"
          >
            View Latest Work <ArrowRight size={16} />
          </Link>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative justify-self-center md:justify-self-end"
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 to-secondary/20 rounded-full blur-2xl opacity-60" />
          <div className="relative w-56 h-56 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-card shadow-2xl ring-2 ring-primary/30">
            <img
              src={profilePhoto}
              alt="Joshua Marion Henry — AI/ML Engineer and Data Engineer"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        <StatCard value="100+" label="Days of Engineering" />
        <StatCard value="32M+" label="Rows Processed" />
        <StatCard value="50+" label="Engineering Tasks" />
        <StatCard value="6+" label="Production Projects" />
      </div>

      {/* Tech Stack */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="font-display text-sm uppercase tracking-wider text-muted-foreground mb-4">Core Technologies</h2>
        <div className="flex flex-wrap gap-3">
          {techStack.map((t, i) => (
            <TechBadge key={t} label={t} variant={i >= 8 ? "secondary" : "primary"} />
          ))}
        </div>
      </motion.div>

      {/* Featured */}
      <div className="grid md:grid-cols-3 gap-6">
        {featured.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Link to={f.to} className="block bg-card border border-border rounded-lg p-6 card-hover h-full group">
              <f.icon className={`mb-4 ${f.accent === "primary" ? "text-primary" : "text-secondary"}`} size={28} />
              <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {f.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{f.desc}</p>
              <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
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
