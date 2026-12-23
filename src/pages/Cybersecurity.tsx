import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import TechBadge from "@/components/TechBadge";

const skills = [
  "Ethical Hacking", "Penetration Testing", "Network Monitoring", "Vulnerability Assessment",
  "Metasploit", "Wireshark", "Burp Suite", "Nmap", "Kali Linux", "Airodump-ng",
  "Snort", "Cryptography", "Steganography", "SQL Injection", "Digital Forensics",
];

const Cybersecurity = () => (
  <div className="min-h-screen pt-24 pb-12">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="Cybersecurity Experience"
        subtitle="Building secure systems with an offensive security mindset."
        accent="secondary"
      />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-border rounded-lg p-8 mb-12">
        <h3 className="font-display text-xl font-semibold text-secondary mb-4">Security Background</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          My foundation in cybersecurity was built through a B.Tech specialization in Cyber Security
          and IoT, complemented by hands-on ethical hacking internship experience. This background
          gives me a security-first perspective when designing data systems and engineering pipelines.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          From reconnaissance and vulnerability assessment to network forensics and penetration testing,
          I've developed a comprehensive understanding of offensive and defensive security practices
          that inform every system I build.
        </p>
      </motion.div>

      {/* Skills */}
      <div className="mb-12">
        <h3 className="font-display text-sm uppercase tracking-wider text-muted-foreground mb-4">Security Toolkit</h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => <TechBadge key={s} label={s} variant="secondary" />)}
        </div>
      </div>

      {/* Work Experience */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card border border-border rounded-lg p-8 mb-12">
        <h3 className="font-display text-xl font-semibold text-secondary mb-2">Ethical Hacker Intern</h3>
        <p className="text-muted-foreground text-sm mb-4">Skill Vertex · Oct 2022 – Nov 2022</p>
        <ul className="space-y-2">
          {[
            "Conducted reconnaissance and information gathering on target systems",
            "Performed password analysis, SQL injection testing, and vulnerability scanning",
            "Produced detailed vulnerability assessment reports with remediation recommendations",
          ].map((item, i) => (
            <li key={i} className="text-muted-foreground text-sm flex items-start gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Projects */}
      <h3 className="font-display text-2xl font-bold text-foreground mb-6">Security Projects</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <ProjectCard
          title="Digital Forensics Investigation"
          description="Simulated cyber espionage investigation with comprehensive evidence collection, network monitoring, and data integrity verification."
          tech={["Airodump", "Snort", "Hashdeep", "Steganography"]}
          features={["Network traffic capture and analysis", "Hash-based data integrity validation", "Steganographic evidence extraction"]}
          accent="secondary"
        />
        <ProjectCard
          title="WhatsApp Activity Classification"
          description="Deep learning system for identifying in-app activities through wireless network traffic analysis."
          tech={["Airodump-ng", "DNN", "Python"]}
          features={["Wireless packet sniffing and labeling", "DNN-based activity prediction", "Network behavior classification"]}
          accent="secondary"
        />
        <ProjectCard
          title="Android 10 Penetration Testing"
          description="Security assessment of Android 10 using hardware-based attack vectors with Raspberry Pi and Kali Linux."
          tech={["Kali Linux", "Raspberry Pi", "Android"]}
          features={["Remote access exploitation", "Hardware-assisted penetration testing", "Mobile OS vulnerability analysis"]}
          accent="secondary"
        />
        <ProjectCard
          title="Interactive Amazon Prime Dashboard"
          description="Data visualization dashboard for analyzing movie release patterns, genre distribution, and rating trends on Amazon Prime."
          tech={["Data Visualization", "Python", "Analytics"]}
          features={["Genre and rating trend analysis", "Release date pattern visualization", "Interactive filtering and exploration"]}
          accent="secondary"
        />
      </div>
    </div>
  </div>
);

export default Cybersecurity;
