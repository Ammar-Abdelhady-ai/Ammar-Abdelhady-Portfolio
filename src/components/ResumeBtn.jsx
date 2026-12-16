import { FaExternalLinkAlt } from "react-icons/fa";
import { profile } from "../data/portfolio";

const ResumeBtn = () => {
  if (!profile.resume) return null;
  return (
    <a
      href={profile.resume}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-12 items-center justify-center gap-2 rounded-control border border-rule-2 bg-paper-2 px-5 font-medium text-ink transition-colors duration-150 hover:border-accent hover:text-accent"
    >
      <span>Resume</span>
      <FaExternalLinkAlt aria-hidden="true" className="text-[13px]" />
    </a>
  );
};

export default ResumeBtn;
