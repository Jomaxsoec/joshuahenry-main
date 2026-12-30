import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import TechBadge from "@/components/TechBadge";
import profilePhoto from "@/assets/profile.jpeg";

const About = () => (
  <div className="min-h-screen pt-36 pb-16">
    <div className="container mx-auto px-4 max-w-3xl">
      <SectionHeading title="About Me" subtitle="Engineer. Builder. Security-minded." />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6 text-muted-foreground leading-relaxed"
      >
        <div className="relative w-40 h-40 mb-10">
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-violet-600/50 to-fuchsia-500/30 blur-2xl" />
          <img
            src={profilePhoto}
            alt="Joshua Marion Henry"
            className="relative w-40 h-40 rounded-3xl object-cover border border-white/15"
          />
        </div>
        <p>
          I hold a B.Tech in Computer Science with a specialization in Cyber Security and IoT from
          Sri Ramachandra Engineering and Technology. My core passion has always been <strong className="text-secondary">Cybersecurity and Ethical Hacking</strong> — 
          my ultimate goal is to become a Red Team specialist, operating at the cutting edge of offensive security.
        </p>
        <p>
          To get there, I'm strategically building deep expertise across Data Engineering, AI/ML, and 
          software development — not as a detour, but as a force multiplier for my cybersecurity ambitions. 
          Understanding how data pipelines, AI systems, and modern applications are built gives me a 
          profound advantage in identifying vulnerabilities, crafting sophisticated attack vectors, and 
          contributing meaningfully to network defense and security operations.
        </p>
        <p>
          My recent professional experience as a Data Engineering Intern sharpened my skills in 
          production-grade ETL systems, distributed computing with Apache Spark, and AI-powered 
          automation using large language models. Every system I learn to build is a system I learn 
          to secure.
        </p>
        <p>
          I believe the future of cybersecurity belongs to engineers who understand the full stack — 
          from data infrastructure to AI models to cloud-native architectures. That's exactly the 
          professional I'm becoming: a security-first engineer who can think like both a builder and a breaker.
        </p>

        <div className="pt-6 border-t border-border">
          <h3 className="font-display text-foreground font-semibold text-lg mb-4">Core Competencies</h3>
          <div className="flex flex-wrap gap-2">
            {["Ethical Hacking", "Red Team Operations", "Penetration Testing", "Network Security",
              "Cybersecurity", "Data Pipeline Engineering", "AI & LLM Integration", "Distributed Computing",
              "Cloud Architecture", "Python", "SQL",
            ].map((s) => (
              <TechBadge key={s} label={s} variant="primary" />
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-border">
          <h3 className="font-display text-foreground font-semibold text-lg mb-4">Languages</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { lang: "Tamil", level: "Native" },
              { lang: "English", level: "Professional" },
              { lang: "Japanese", level: "Elementary" },
              { lang: "German", level: "Elementary" },
            ].map((l) => (
              <div key={l.lang} className="surface p-3">
                <div className="text-foreground font-medium text-sm">{l.lang}</div>
                <div className="text-muted-foreground text-xs">{l.level}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </div>
);

export default About;
