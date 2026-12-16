import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import profileImg from "../assets/profile-img.jpg";
import { experience, profile } from "../data/portfolio";
import ResumeBtn from "./ResumeBtn";

const primaryRole = experience[0];
const partTimeRole = experience[1];

const readoutRows = [
  {
    label: "Role",
    value: `${primaryRole.title} at ${primaryRole.company}`,
    date: `since ${primaryRole.startDate}`,
  },
  {
    label: "Part-time",
    value: `${partTimeRole.title.replace(" (Part-time)", "")} at ${partTimeRole.company}`,
    date: `since ${partTimeRole.startDate}`,
  },
  {
    label: "Clouds",
    value: "AWS, Oracle Cloud, DigitalOcean",
    date: null,
  },
  {
    label: "Certified",
    value: "AWS Solutions Architect Associate, OCI Architect Associate",
    date: null,
  },
];

const Hero = () => {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="mx-auto w-full max-w-container px-5 pb-16 pt-10 md:px-8 md:pb-20 md:pt-14"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-[14px] font-medium text-muted">
            <FaMapMarkerAlt aria-hidden="true" className="text-[13px] text-accent" />
            <span>DevOps Engineer, Cairo</span>
          </p>

          <h1
            id="home-heading"
            className="mt-4 text-[38px] font-medium leading-[1.05] text-ink lg:text-[56px]"
          >
            Cloud infrastructure that ships and stays up
          </h1>

          <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.55] text-ink-2">
            I build and run AWS, Oracle Cloud and DigitalOcean platforms with
            Terraform, Kubernetes and Nomad.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-control bg-accent px-5 font-medium text-accent-ink transition-colors duration-150 hover:bg-ink"
            >
              <FaEnvelope aria-hidden="true" className="text-[15px]" />
              <span>Email me</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-control border border-rule-2 bg-paper-2 px-5 font-medium text-ink transition-colors duration-150 hover:border-accent hover:text-accent"
            >
              <FaLinkedin aria-hidden="true" className="text-[16px]" />
              <span>LinkedIn</span>
            </a>

            <ResumeBtn />

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-1 font-medium text-ink underline decoration-rule-2 underline-offset-4 transition-colors duration-150 hover:text-accent"
            >
              <FaGithub aria-hidden="true" className="text-[16px]" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <aside className="min-w-0 lg:col-span-5">
          <div className="overflow-hidden rounded-card border border-rule bg-paper-2">
            <img
              src={profileImg}
              alt={profile.name}
              className="block aspect-[4/3] w-full object-cover object-[center_28%]"
            />
            <div className="border-t border-rule px-5 py-2.5">
              <p className="text-[14px] font-medium text-muted">Now</p>
            </div>
            <dl className="divide-y divide-rule border-t border-rule">
              {readoutRows.map(({ label, value, date }) => (
                <div
                  key={label}
                  className="flex flex-col gap-0.5 px-5 py-3 sm:grid sm:grid-cols-[92px_minmax(0,1fr)] sm:items-baseline sm:gap-3"
                >
                  <dt className="text-[14px] font-medium text-muted">{label}</dt>
                  <dd className="min-w-0 text-[15px] leading-[1.45] text-ink-2">
                    <span>{value}</span>
                    {date && (
                      <span className="block font-mono text-[13px] text-cool">
                        {date}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
