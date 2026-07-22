import { motion } from "framer-motion";
import { metrics } from "../data/portfolio";

export default function ProofStrip() {
  return (
    <section className="proof-strip" aria-label="Career highlights">
      {metrics.map((metric, index) => (
        <motion.article
          key={metric.label}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ delay: index * 0.08 }}
        >
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </motion.article>
      ))}
    </section>
  );
}
