import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Mail, MapPin, Github, Linkedin } from "lucide-react";

const contacts = [
  { icon: Mail, label: "Email", value: "joshuamarionh0203@gmail.com", href: "mailto:joshuamarionh0203@gmail.com" },
  { icon: MapPin, label: "Location", value: "Chennai, India", href: undefined },
  { icon: Github, label: "GitHub", value: "github.com/Jomaxsoec", href: "https://github.com/Jomaxsoec" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/joshua-henry2003", href: "https://linkedin.com/in/joshua-henry2003" },
];

const Contact = () => (
  <div className="min-h-screen pt-24 pb-12">
    <div className="container mx-auto px-4 max-w-2xl">
      <SectionHeading title="Contact" subtitle="Let's connect and build something impactful." />

      <div className="space-y-4">
        {contacts.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            {c.href ? (
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="block bg-card border border-border rounded-lg p-5 card-hover group">
                <div className="flex items-center gap-4">
                  <c.icon className="text-primary shrink-0" size={20} />
                  <div>
                    <div className="text-sm text-muted-foreground">{c.label}</div>
                    <div className="text-foreground font-medium group-hover:text-primary transition-colors">{c.value}</div>
                  </div>
                </div>
              </a>
            ) : (
              <div className="bg-card border border-border rounded-lg p-5">
                <div className="flex items-center gap-4">
                  <c.icon className="text-primary shrink-0" size={20} />
                  <div>
                    <div className="text-sm text-muted-foreground">{c.label}</div>
                    <div className="text-foreground font-medium">{c.value}</div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default Contact;
