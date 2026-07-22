import { motion } from "framer-motion";
import { capabilities } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Capabilities() {
  return (
    <section className="capabilities section-pad">
      <SectionHeading kicker="Capabilities" title="What I can own from idea to insight." />
      <div className="capability-list">
        {capabilities.map((item, index) => (
          <motion.article
            key={item.number}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.65 }}
            transition={{ delay: index * 0.07 }}
          >
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
