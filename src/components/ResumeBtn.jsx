import { FaExternalLinkAlt } from "react-icons/fa";
import { profile } from "../data/portfolio";

const ResumeBtn = () => {
  if (!profile.resume) return null;
  return (
    <a
      href={profile.resume}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 flex items-center gap-2 text-nowrap rounded-lg border border-indigo-600 bg-black px-5 py-3 font-bold text-white shadow-lg shadow-indigo-700 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-600"
    >
      My Resume
      <FaExternalLinkAlt className="text-sm" />
    </a>
  );
};

export default ResumeBtn;
