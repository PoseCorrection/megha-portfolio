import { motion } from "framer-motion";
import { profile } from "../data/portfolio";

export default function Contact() {
  return (
    <section className="contact section-pad" id="contact">
      <motion.div
        className="contact-panel"
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.35 }}
      >
        <p className="section-kicker">Let’s work together</p>
        <h2>Have a brand with plenty to say—but no consistent way to say it?</h2>
        <p>
          I’m open to social media and content roles where strategy, execution, community, and thoughtful
          collaboration matter.
        </p>
        <div className="contact-actions">
          <motion.a
            className="button button-light"
            href={`mailto:${profile.email}?subject=Portfolio enquiry for Megha`}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            Email Megha
          </motion.a>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </motion.div>
    </section>
  );
}
