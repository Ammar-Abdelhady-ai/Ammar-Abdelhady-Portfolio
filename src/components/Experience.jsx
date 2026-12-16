import { motion } from "framer-motion";
import { TbServerCog } from "react-icons/tb";
import {
  FaCheckCircle,
  FaExternalLinkAlt,
  FaLaptopCode,
  FaMapMarkerAlt,
  FaRegCalendarAlt,
} from "react-icons/fa";
import { FaCodeCompare } from "react-icons/fa6";
import GlowCard from "./GlowCard";
import { experience as experienceData, projects } from "../data/portfolio";

const icons = {
  dafa: TbServerCog,
  bdc: FaCodeCompare,
  memphis: FaLaptopCode,
};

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

const variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const Experience = () => {
  return (
    <section
      id="experience"
      className="mt-20 flex min-h-screen w-full items-center justify-center px-4 py-28 md:mt-10 md:px-8"
    >
      <div className="flex w-full flex-col items-center justify-center gap-10 text-white">
        <motion.h2
          variants={variants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center text-4xl font-light text-white md:text-6xl"
        >
          Professional Experience
        </motion.h2>

        <ol className="relative flex w-full max-w-[960px] flex-col gap-12">
          {/* Timeline rail */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-2 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-pink-500 md:left-7"
          />

          {experienceData.map((experience, index) => {
            const Icon = icons[experience.id] ?? FaLaptopCode;
            const isCurrent = experience.endDate.toLowerCase() === "present";
            const relatedProjects = projects.filter(
              (project) => project.company === experience.company,
            );

            return (
              <motion.li
                key={experience.id}
                variants={variants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-12 md:pl-20"
              >
                {/* Timeline node */}
                <span className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-gray-950 ring-2 ring-indigo-500 shadow-lg shadow-indigo-700/50 md:h-14 md:w-14">
                  <Icon className="text-xl text-blue-400 md:text-2xl" />
                </span>

                <GlowCard>
                  {/* Header */}
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="flex flex-wrap items-center gap-3 text-xl font-bold md:text-2xl">
                        {experience.title}
                        {isCurrent && (
                          <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                            Current
                          </span>
                        )}
                      </h3>
                      {experience.url ? (
                        <a
                          href={experience.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1.5 font-semibold text-blue-400 transition-colors hover:text-blue-300 hover:underline"
                        >
                          {experience.company}
                          <FaExternalLinkAlt className="text-xs" />
                        </a>
                      ) : (
                        <p className="mt-1 font-semibold text-blue-400">{experience.company}</p>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5 text-sm md:items-end">
                      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-gray-200">
                        <FaRegCalendarAlt className="text-indigo-300" />
                        {experience.startDate} – {experience.endDate}
                      </span>
                      <span className="text-gray-400 md:pr-1">
                        {duration(experience.startDate, experience.endDate)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 flex items-center gap-2 text-sm text-gray-400">
                    <FaMapMarkerAlt className="text-pink-400" />
                    {experience.location}
                  </p>

                  {experience.summary && (
                    <p className="mt-5 rounded-r-lg border-l-2 border-indigo-400 bg-indigo-500/10 px-4 py-3 text-gray-100">
                      {experience.summary}
                    </p>
                  )}

                  <ul className="mt-5 space-y-3 text-gray-300">
                    {experience.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <FaCheckCircle className="mt-1 shrink-0 text-sm text-blue-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {relatedProjects.length > 0 && (
                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Projects
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {relatedProjects.map((project) => (
                          <a
                            key={project.id}
                            href="#projects"
                            className="rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-200 transition-colors hover:border-indigo-400 hover:bg-indigo-500/25 hover:text-white"
                          >
                            {project.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </GlowCard>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
