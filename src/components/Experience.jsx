import { FaExternalLinkAlt } from "react-icons/fa";
import { experience as experienceData, projects } from "../data/portfolio";
import SectionHead from "./SectionHead";

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

// "Feb 2025" -> Date; "Present" -> today
const parseMonth = (value) => {
  if (value.toLowerCase() === "present") return new Date();
  const [month, year] = value.split(" ");
  return new Date(Number(year), MONTHS.indexOf(month.slice(0, 3)));
};

// Inclusive month count, e.g. Apr 2023 – Aug 2024 -> "1 yr 5 mos"
const duration = (start, end) => {
  const from = parseMonth(start);
  const to = parseMonth(end);
  const total =
    (to.getFullYear() - from.getFullYear()) * 12 +
    (to.getMonth() - from.getMonth()) +
    1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [
    years && `${years} yr${years > 1 ? "s" : ""}`,
    months && `${months} mo${months > 1 ? "s" : ""}`,
  ]
    .filter(Boolean)
    .join(" ");
};

const Experience = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto w-full max-w-container px-5 pb-16 md:px-8 md:pb-24"
    >
      <SectionHead id="experience-heading" title="Experience" />

      <ol className="ml-[4px] max-w-[78ch] space-y-12 border-l border-rule-2 pl-6 md:pl-8">
        {experienceData.map((role) => {
          const isCurrent = role.endDate.toLowerCase() === "present";
          const relatedProjects = projects.filter(
            (project) => project.company === role.company,
          );

          return (
            <li key={role.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[29px] top-[7px] h-[9px] w-[9px] md:-left-[37px] ${
                  isCurrent ? "bg-accent" : "bg-rule-2"
                }`}
              />

              <p className="font-mono text-[14px] text-cool">
                {role.startDate} – {role.endDate} (
                {duration(role.startDate, role.endDate)})
              </p>

              <h3 className="mt-1.5 text-[22px] font-medium leading-[1.2] text-ink">
                {role.title}
              </h3>

              <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                {role.url ? (
                  <a
                    href={role.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-ink-2 underline decoration-rule-2 underline-offset-4 transition-colors duration-150 hover:text-accent"
                  >
                    <span>{role.company}</span>
                    <FaExternalLinkAlt
                      aria-hidden="true"
                      className="text-[12px]"
                    />
                  </a>
                ) : (
                  <span className="font-medium text-ink-2">{role.company}</span>
                )}
                <span className="text-[15px] text-muted">{role.location}</span>
              </div>

              {role.summary && (
                <p className="mt-4 text-[17px] leading-[1.55] text-ink-2">
                  {role.summary}
                </p>
              )}

              <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-[1.55] text-ink-2 marker:text-muted">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {relatedProjects.length > 0 && (
                <p className="mt-4 text-[15px] text-muted">
                  Projects:{" "}
                  {relatedProjects.map((project, index) => (
                    <span key={project.id}>
                      {index > 0 && ", "}
                      <a
                        href="#projects"
                        className="text-ink underline decoration-rule-2 underline-offset-4 transition-colors duration-150 hover:text-accent"
                      >
                        {project.name}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default Experience;
