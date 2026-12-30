import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import databricksCert from "@/assets/databricks-cert.png";
import ciscoBadge from "@/assets/cisco-ethical-hacker.png";
import claudeCert from "@/assets/claude-cert.jpg";

type Cert = { name: string; issuer: string; featured?: boolean; image?: string; badgeStyle?: boolean };

const certCategories: { title: string; certs: Cert[] }[] = [
  {
    title: "Professional Certifications",
    certs: [
      { name: "Claude Certified Architect", issuer: "Anthropic · Issued Apr 2026 · Valid through Oct 2026", featured: true, image: claudeCert },
      { name: "Databricks Certified Data Engineer Associate", issuer: "Databricks · Issued Oct 2025 · Expires Oct 2027", featured: true, image: databricksCert },
      { name: "Cisco Certified Ethical Hacker", issuer: "Cisco Networking Academy · Verified", featured: true, image: ciscoBadge, badgeStyle: true },
      { name: "Ethical Hacker Certification", issuer: "Skill Vertex" },
    ],
  },
  {
    title: "Technical Courses",
    certs: [
      { name: "Databricks Generative AI Fundamentals", issuer: "Databricks" },
      { name: "Apache Spark & PySpark Programming", issuer: "Udemy" },
      { name: "Spark Streaming & Structured Streaming", issuer: "Udemy" },
      { name: "Python Programming Bootcamp", issuer: "Udemy" },
      { name: "MySQL Bootcamp", issuer: "Udemy" },
      { name: "AWS Cloud Fundamentals", issuer: "Udemy" },
    ],
  },
  {
    title: "Workshops",
    certs: [
      { name: "Ethical Hacking Workshop", issuer: "Hands-on SQL Injection & Metasploit in Kali Linux" },
    ],
  },
];

const Certifications = () => (
  <div className="min-h-screen pt-36 pb-16">
    <div className="container mx-auto px-4 max-w-3xl">
      <SectionHeading title="Certifications" subtitle="Continuous learning across data engineering, AI, and security." />

      <div className="space-y-10">
        {certCategories.map((cat, ci) => (
          <motion.div key={cat.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: ci * 0.1 }}>
            <h3 className="font-display text-sm uppercase tracking-wider text-muted-foreground mb-4">{cat.title}</h3>
            <div className="space-y-3">
              {cat.certs.map((c) => (
                <div
                  key={c.name}
                  className={`surface p-5 card-hover ${
                    c.featured ? "border-primary/50 ring-1 ring-primary/20" : "border-border"
                  }`}
                >
                  {c.featured && (
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/30 mb-3">
                      Featured
                    </span>
                  )}
                  <h4 className="font-display font-semibold text-foreground">{c.name}</h4>
                  <p className="text-muted-foreground text-sm mt-1">{c.issuer}</p>
                  {c.image && !c.badgeStyle && (
                    <div className="mt-4 rounded-lg overflow-hidden border border-border">
                      <img src={c.image} alt={c.name} className="w-full h-auto" />
                    </div>
                  )}
                  {c.image && c.badgeStyle && (
                    <div className="mt-4 flex justify-center">
                      <img src={c.image} alt={c.name} className="w-36 h-36 object-contain rounded-xl" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default Certifications;
