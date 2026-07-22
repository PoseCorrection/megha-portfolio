import { motion } from "framer-motion";
import { profile } from "../data/portfolio";

const words = profile.headline.split(" ");

export default function Hero() {
  return (
    <section className="hero section-pad" id="top">
      <motion.p
        className="hero-name"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
      >
        {profile.name}
      </motion.p>

      <div className="hero-meta">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
          {profile.role}
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
          {profile.location}
        </motion.p>
      </div>

      <h1 className="hero-title" aria-label={profile.headline}>
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            aria-hidden="true"
            initial={{ opacity: 0, y: "0.8em" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 * index + 0.18 }}
          >
            {word}&nbsp;
          </motion.span>
        ))}
      </h1>

      <div className="hero-bottom">
        <motion.p
          className="hero-summary"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          {profile.summary}
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
        >
          <a className="button button-primary" href="#work">
            View selected work
          </a>
          <a className="text-link" href={profile.resumePath} target="_blank" rel="noreferrer">
            Download résumé <span aria-hidden="true">↗</span>
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-orbit"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85, rotate: -12 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 0.45, duration: 1 }}
      >
        <span>Strategy</span>
        <span>Content</span>
        <span>Community</span>
      </motion.div>
    </section>
  );
}
