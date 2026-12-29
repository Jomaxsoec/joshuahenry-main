import { motion } from "framer-motion";

const SectionHeading = ({ title, subtitle, accent = "primary" }: { title: string; subtitle?: string; accent?: "primary" | "secondary" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="mb-12"
  >
    <h2 className={`font-display text-3xl md:text-4xl font-bold mb-3 ${accent === "primary" ? "text-gradient-primary" : "text-secondary"}`}>
      {title}
    </h2>
    {subtitle && <p className="text-muted-foreground text-lg max-w-2xl">{subtitle}</p>}
  </motion.div>
);

export default SectionHeading;
