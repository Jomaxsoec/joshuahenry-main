import { motion } from "framer-motion";

const SectionHeading = ({ title, subtitle, accent = "primary" }: { title: string; subtitle?: string; accent?: "primary" | "secondary" }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className="mb-14"
  >
    <div className="flex items-center gap-3 mb-5">
      <span className={`h-px w-10 ${accent === "primary" ? "bg-primary" : "bg-secondary"}`} />
      <span className={`eyebrow ${accent === "primary" ? "" : "!text-secondary"}`}>Joshua Marion Henry</span>
    </div>
    <h1 className={`font-display text-4xl md:text-6xl font-bold mb-4 leading-[1.05] ${accent === "primary" ? "text-gradient-primary" : "text-secondary"}`}>
      {title}
    </h1>
    {subtitle && <p className="text-muted-foreground text-lg max-w-2xl">{subtitle}</p>}
  </motion.div>
);

export default SectionHeading;
