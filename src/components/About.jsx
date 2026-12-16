import { FaAws, FaCertificate, FaGraduationCap } from "react-icons/fa";
import { SiHuawei, SiOracle, SiUdemy } from "react-icons/si";
import { about, certifications, education, languages } from "../data/portfolio";
import SectionHead from "./SectionHead";

const issuerIcons = {
  AWS: FaAws,
  Oracle: SiOracle,
  Udemy: SiUdemy,
  Huawei: SiHuawei,
};

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-container px-5 pb-16 md:px-8 md:pb-24"
    >
      <SectionHead id="about-heading" title="About" />

      <div className="max-w-[68ch] space-y-4 text-[17px] leading-[1.55] text-ink-2">
        {about.slice(1).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-6">
        <div className="rounded-card border border-rule bg-paper-2 p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-rule bg-paper-3 text-ink-2">
              <FaGraduationCap aria-hidden="true" className="text-[18px]" />
            </span>
            <p className="text-[14px] font-medium text-muted">Education</p>
          </div>

          <h3 className="mt-4 text-[21px] font-medium leading-[1.2] text-ink">
            {education.degree}
          </h3>

          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="text-ink-2">{education.school}</span>
            <span className="text-[15px] text-muted">{education.location}</span>
            <span className="font-mono text-[14px] text-cool">
              {education.dates}
            </span>
          </div>

          <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.55] text-ink-2">
            {education.note}
          </p>
        </div>

        {languages.length > 0 && (
          <div className="overflow-hidden rounded-card border border-rule bg-paper-2">
            <div className="border-b border-rule px-5 py-3.5 md:px-6">
              <h3 className="text-[15px] font-medium text-muted">Languages</h3>
            </div>
            <ul className="divide-y divide-rule">
              {languages.map(({ name, level }) => (
                <li
                  key={name}
                  className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 md:px-6"
                >
                  <span className="font-medium text-ink">{name}</span>
                  <span className="text-[15px] text-muted">{level}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="overflow-hidden rounded-card border border-rule bg-paper-2">
          <div className="border-b border-rule px-5 py-3.5 md:px-6">
            <h3 className="text-[15px] font-medium text-muted">
              Certifications
            </h3>
          </div>
          <ul className="grid grid-cols-1 gap-px bg-rule md:grid-cols-2">
            {certifications.map(({ name, issuer }) => {
              const Icon = issuerIcons[issuer] ?? FaCertificate;
              return (
                <li
                  key={name}
                  className="flex items-center gap-4 bg-paper-2 px-5 py-4 md:px-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-rule bg-paper-3 text-ink-2">
                    <Icon aria-hidden="true" className="text-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium leading-[1.3] text-ink">{name}</p>
                    <p className="mt-0.5 text-[14px] text-muted">{issuer}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
