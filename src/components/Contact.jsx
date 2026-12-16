import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/portfolio";

const Contact = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full border-t border-rule bg-paper-3"
    >
      <div className="mx-auto w-full max-w-container px-5 py-16 md:px-8 md:py-20">
        <h2
          id="contact-heading"
          className="text-[32px] font-medium leading-[1.05] text-ink md:text-[38px]"
        >
          Hiring for DevOps or platform work?
        </h2>

        <p className="mt-4 max-w-[55ch] text-[17px] leading-[1.55] text-ink-2">
          Email is the fastest way to reach me.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-12 max-w-full items-center justify-center gap-2.5 rounded-control bg-accent px-5 py-2.5 text-[15px] font-medium text-accent-ink transition-colors duration-150 hover:bg-ink sm:text-[17px]"
          >
            <FaEnvelope aria-hidden="true" className="shrink-0 text-[15px]" />
            <span className="break-all">{profile.email}</span>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-ink underline decoration-rule-2 underline-offset-4 transition-colors duration-150 hover:text-accent"
          >
            <FaLinkedin aria-hidden="true" className="text-[16px]" />
            <span>LinkedIn</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-ink underline decoration-rule-2 underline-offset-4 transition-colors duration-150 hover:text-accent"
          >
            <FaGithub aria-hidden="true" className="text-[16px]" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
