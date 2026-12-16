import {
  FaCubes,
  FaExternalLinkAlt,
  FaHeartbeat,
  FaSearch,
} from "react-icons/fa";
import {
  SiDocker,
  SiJenkins,
  SiKubernetes,
  SiTerraform,
} from "react-icons/si";

const projectIcons = {
  ticketshappy: SiKubernetes,
  gitops: SiTerraform,
  nti: SiJenkins,
  kubedock: SiDocker,
  heartbeat: FaHeartbeat,
  jobmatcher: FaSearch,
};

const ProjectCard = ({ project }) => {
  const Icon = projectIcons[project.id] ?? FaCubes;
  const affiliation = [project.company, project.role]
    .filter(Boolean)
    .join(", ");
  const isFeatured = project.id === "ticketshappy";

  return (
    <article
      className={`flex min-w-0 flex-col rounded-card border border-rule bg-paper-2 p-6 md:p-7 ${
        isFeatured ? "lg:col-span-2" : ""
      }`}
    >
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-rule bg-paper-3 text-accent">
          <Icon aria-hidden="true" className="text-[22px]" />
        </span>
        <div className="min-w-0">
          <h3 className="text-[21px] font-medium leading-[1.2] text-ink md:text-[23px]">
            {project.name}
          </h3>
          {project.subtitle && (
            <p className="mt-1 text-[15px] text-muted">{project.subtitle}</p>
          )}
        </div>
      </div>

      {(affiliation || project.dates) && (
        <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[14px]">
          {affiliation && <span className="text-muted">{affiliation}</span>}
          {project.dates && (
            <span className="font-mono text-cool">{project.dates}</span>
          )}
        </div>
      )}

      <p className="mt-4 max-w-[72ch] text-[16px] leading-[1.55] text-ink-2">
        {project.description}
      </p>

      {project.highlights.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[15px] leading-[1.55] text-ink-2 marker:text-muted">
          {project.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      {project.technologies.length > 0 && (
        <p className="mt-5 text-[14px] leading-[1.5] text-muted">
          <span className="font-medium">Built with:</span>{" "}
          {project.technologies.join(", ")}
        </p>
      )}

      {project.links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-5">
          {project.links.map(({ label, url }) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center font-medium text-ink underline decoration-rule-2 underline-offset-4 transition-colors duration-150 hover:text-accent"
            >
              <span>{label}</span>{" "}
              <FaExternalLinkAlt
                aria-hidden="true"
                className="ml-1.5 text-[12px]"
              />
            </a>
          ))}
        </div>
      )}
    </article>
  );
};

export default ProjectCard;
