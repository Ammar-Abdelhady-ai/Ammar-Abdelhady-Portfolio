import {
  FaAward,
  FaCertificate,
  FaGraduationCap,
  FaLanguage,
  FaMapMarkerAlt,
  FaRegCalendarAlt,
} from "react-icons/fa";
import { FaAws } from "react-icons/fa";
import { SiHuawei, SiOracle, SiUdemy } from "react-icons/si";
import GlowCard from "./GlowCard";
import ScrollReveal from "./ScrollReveal";
import { about, certifications, education, languages } from "../data/portfolio";

// Issuer logo for each certification; anything else falls back to an award icon.
const issuerIcons = {
  AWS: { icon: FaAws, color: "text-orange-400" },
  Oracle: { icon: SiOracle, color: "text-red-500" },
  Udemy: { icon: SiUdemy, color: "text-purple-400" },
  Huawei: { icon: SiHuawei, color: "text-red-500" },
};

const CardTitle = ({ icon: Icon, children }) => (
  <h3 className="mb-6 flex items-center gap-3 text-xl font-semibold">
    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-pink-500 shadow-lg shadow-indigo-900">
      <Icon className="text-xl text-white" />
    </span>
    {children}
  </h3>
);

const Pill = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-gray-200">
    <Icon className="text-indigo-300" />
    {children}
  </span>
);

const About = () => {
  return (
    <section
      id="about"
      className="flex w-full max-w-[1100px] flex-col items-center gap-12 px-4 py-24 text-white"
    >
      <ScrollReveal>
        <h2 className="text-4xl font-light md:text-6xl">About Me</h2>
      </ScrollReveal>

      <ScrollReveal>
        <div className="flex max-w-[800px] flex-col gap-5 text-pretty text-center text-gray-300 md:text-lg">
          {/* about[0] is shown in the Hero */}
          {about.slice(1).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </ScrollReveal>

      <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left column: Education + Languages */}
        <div className="flex flex-col gap-8">
          <ScrollReveal>
            <GlowCard>
              <CardTitle icon={FaGraduationCap}>Education</CardTitle>
              <p className="text-lg font-semibold leading-snug">
                {education.degree}
              </p>
              <p className="mt-1 text-gray-400">{education.school}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Pill icon={FaRegCalendarAlt}>{education.dates}</Pill>
                <Pill icon={FaMapMarkerAlt}>{education.location}</Pill>
              </div>
              <p className="mt-5 flex items-start gap-3 rounded-r-lg border-l-2 border-pink-400 bg-pink-500/10 px-4 py-3 text-gray-100">
                <FaAward className="mt-1 shrink-0 text-pink-300" />
                {education.note}
              </p>
            </GlowCard>
          </ScrollReveal>

          {languages.length > 0 && (
          <ScrollReveal delay={0.1}>
            <GlowCard>
              <CardTitle icon={FaLanguage}>Languages</CardTitle>
              <ul className="flex flex-col gap-3">
                {languages.map(({ name, level }) => (
                  <li
                    key={name}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <span className="font-semibold">{name}</span>
                    <span className="rounded-full bg-indigo-500/15 px-3 py-0.5 text-sm text-indigo-200">
                      {level}
                    </span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </ScrollReveal>
          )}
        </div>

        {/* Right column: Certifications */}
        <ScrollReveal delay={0.2} className="h-full">
          <GlowCard>
            <CardTitle icon={FaCertificate}>Certifications</CardTitle>
            <ul className="flex flex-col gap-3">
              {certifications.map(({ name, issuer }) => {
                const { icon: Icon, color } = issuerIcons[issuer] ?? {
                  icon: FaAward,
                  color: "text-amber-300",
                };
                return (
                  <li
                    key={name}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors duration-300 hover:border-indigo-400/50 hover:bg-indigo-500/10"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-900 ring-1 ring-white/10">
                      <Icon className={`text-lg ${color}`} />
                    </span>
                    <div>
                      <p className="font-semibold leading-snug">{name}</p>
                      <p className="text-sm text-gray-400">{issuer}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </GlowCard>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
