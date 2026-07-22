import { motion } from "framer-motion";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
    >
      <motion.div className="project-media" whileHover={{ scale: 0.985 }} transition={{ duration: 0.35 }}>
        <ProjectVisual type={project.visual} index={index} />
      </motion.div>
      <div className="project-copy">
        <p className="project-eyebrow">{project.eyebrow}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="metric-tags" aria-label="Project highlights">
          {project.metrics.map((metric) => <li key={metric}>{metric}</li>)}
        </ul>
        <p className="project-role"><span>Role</span>{project.role}</p>
      </div>
    </motion.article>
  );
}
