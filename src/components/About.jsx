import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="about section-pad" id="about">
      <SectionHeading kicker="About" title="Calm structure behind fast-moving content." />
      <div className="about-grid">
        <motion.p
          className="about-lead"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          I enjoy the part of social media that happens before and after publishing: finding the right angle,
          building a workable calendar, keeping teams aligned, and learning from what the audience actually does.
        </motion.p>
        <motion.div
          className="about-note"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.1 }}
        >
          <p>
            My experience spans agency portfolios, political campaigns, podcasts, newsletters, YouTube,
            WordPress, and community management. That range has taught me to adapt the format without losing
            the message.
          </p>
          <p className="handwritten">Good content should feel human. Good operations make that repeatable.</p>
        </motion.div>
      </div>
    </section>
  );
}
