import { motion } from "framer-motion";
import TechBadge from "./TechBadge";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  features?: string[];
  accent?: "primary" | "secondary";
}

const ProjectCard = ({ title, description, tech, features, accent = "primary" }: ProjectCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-card border border-border rounded-lg p-6 card-hover"
  >
    <h3 className={`font-display text-xl font-semibold mb-3 ${accent === "primary" ? "text-primary" : "text-secondary"}`}>
      {title}
    </h3>
    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{description}</p>
    {features && features.length > 0 && (
      <ul className="mb-4 space-y-1">
        {features.map((f, i) => (
          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${accent === "primary" ? "bg-primary" : "bg-secondary"}`} />
            {f}
          </li>
        ))}
      </ul>
    )}
    <div className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <TechBadge key={t} label={t} variant={accent} />
      ))}
    </div>
  </motion.div>
);

export default ProjectCard;
