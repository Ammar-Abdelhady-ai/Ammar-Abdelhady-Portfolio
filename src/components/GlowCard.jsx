// Card with a thin gradient border, glassy background and a soft glow on hover.
// Used by Experience, About (education / certifications) and the skill groups.
const GlowCard = ({ children, className = "", innerClassName = "" }) => (
  <div
    className={`group relative h-full rounded-2xl bg-gradient-to-br from-indigo-500/50 via-white/10 to-pink-500/40 p-px shadow-lg shadow-indigo-950/50 transition-all duration-300 hover:-translate-y-1 hover:from-indigo-400 hover:to-pink-400 hover:shadow-xl hover:shadow-indigo-700/40 ${className}`}
  >
    <div
      className={`h-full rounded-2xl bg-gray-950/85 p-5 backdrop-blur-md md:p-8 ${innerClassName}`}
    >
      {children}
    </div>
  </div>
);

export default GlowCard;
