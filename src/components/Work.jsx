import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";

export default function Work() {
  return (
    <section className="work section-pad" id="work">
      <SectionHeading
        kicker="Selected work"
        title="Not just posts. Systems that keep content moving."
        description="Three snapshots of strategy, publishing, leadership, and community work across very different environments."
      />
      <div className="project-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
