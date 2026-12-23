import { motion } from "framer-motion";

const StatCard = ({ value, label }: { value: string; label: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="bg-card border border-border rounded-lg p-6 text-center card-hover"
  >
    <div className="font-display text-3xl md:text-4xl font-bold text-gradient-primary mb-2">{value}</div>
    <div className="text-muted-foreground text-sm">{label}</div>
  </motion.div>
);

export default StatCard;
