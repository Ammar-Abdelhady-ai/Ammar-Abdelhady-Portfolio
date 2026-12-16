import { FaExternalLinkAlt, FaRegImage } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

const ImagePlaceholder = ({ name }) => (
  <div className="flex aspect-video w-full shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-indigo-500/60 bg-gradient-to-br from-indigo-950 to-gray-900 p-6 text-center md:w-[300px]">
    <FaRegImage className="text-4xl text-indigo-400" />
    <span className="text-lg font-semibold text-white">{name}</span>
  </div>
);

const ProjectCard = ({ project }) => {
  const meta = [project.company, project.role, project.dates].filter(Boolean);

  return (
    <ScrollReveal>
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-16">
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="w-full shrink-0 rounded-2xl transition-all duration-300 hover:scale-105 md:w-[300px]"
          />
        ) : (
          <ImagePlaceholder name={project.name} />
        )}

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-semibold">
              {project.name}
              {project.subtitle && (
                <span className="block text-lg font-normal text-indigo-300">
                  {project.subtitle}
                </span>
              )}
            </h3>
            {meta.length > 0 && (
              <p className="text-sm text-gray-400">{meta.join(" · ")}</p>
            )}
            <p className="text-gray-300">{project.description}</p>
          </div>

          {project.highlights.length > 0 && (
            <ul className="list-disc space-y-2 pl-5 text-gray-300 marker:text-blue-500">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}

          {project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg bg-black px-3 py-2 text-sm text-white"
                >
                  {technology}
                </span>
              ))}
            </div>
          )}

          {project.links.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-4">
              {project.links.map(({ label, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-fit items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700 hover:shadow-lg"
                >
                  <span>{label}</span>
                  <FaExternalLinkAlt className="text-sm" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
};

export default ProjectCard;
