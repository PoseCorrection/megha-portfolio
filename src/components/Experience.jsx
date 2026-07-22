import { motion } from "framer-motion";
import { experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section className="experience section-pad" id="experience">
      <SectionHeading kicker="Experience" title="Four years of building for different audiences." />
      <div className="timeline">
        {experience.map((item, index) => (
          <motion.article
            key={item.company}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ delay: index * 0.08 }}
          >
            <p className="timeline-date">{item.dates}</p>
            <div>
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.company}</p>
            </div>
            <p className="timeline-detail">{item.detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
