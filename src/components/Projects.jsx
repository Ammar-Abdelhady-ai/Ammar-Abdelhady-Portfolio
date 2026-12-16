import { projects } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
import SectionHead from "./SectionHead";

const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-container px-5 pb-16 md:px-8 md:pb-24"
    >
      <SectionHead id="projects-heading" title="Projects" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
