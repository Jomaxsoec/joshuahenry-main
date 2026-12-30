import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { prefersReducedMotion } from "@/lib/smooth-scroll";

/** Counts up to the leading number in `value` ("32M+" animates 0 → 32, then "M+") when scrolled into view. */
const StatCard = ({ value, label }: { value: string; label: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const match = value.match(/^(\d+)(.*)$/);
  const end = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [shown, setShown] = useState(match && !prefersReducedMotion() ? 0 : end);

  useEffect(() => {
    if (!inView || !match || prefersReducedMotion()) return;
    const controls = animate(0, end, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, end]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="surface p-6 text-center card-hover"
    >
      <div className="font-display text-4xl md:text-5xl font-bold text-gradient-primary mb-2 tabular-nums">
        {match ? `${shown}${suffix}` : value}
      </div>
      <div className="text-muted-foreground text-sm">{label}</div>
    </motion.div>
  );
};

export default StatCard;
