import ProjectCard from "./ProjectCard";
import ScrollReveal from "./ScrollReveal";
import { projects } from "../data/portfolio";

const Projects = () => {
  return (
    <div
      id="projects"
      className="flex min-h-screen w-full flex-col items-center justify-center gap-16 p-4 md:px-14 md:py-24"
    >
      <ScrollReveal>
        <h2 className="text-4xl font-light text-white md:text-6xl">
          My Projects
        </h2>
      </ScrollReveal>
      <div className="flex w-full max-w-[1000px] flex-col gap-16 text-white">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
