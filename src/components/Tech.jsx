import { FaAws } from "react-icons/fa";
import {
  SiAnsible,
  SiConsul,
  SiDigitalocean,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiGrafana,
  SiHelm,
  SiJenkins,
  SiKubernetes,
  SiLinux,
  SiNginx,
  SiNomad,
  SiOracle,
  SiPrometheus,
  SiPython,
  SiSonarqube,
  SiTerraform,
  SiTraefikproxy,
  SiTrivy,
  SiVault,
} from "react-icons/si";
import { motion } from "framer-motion";
import { FaCloud, FaCodeBranch, FaCubes, FaServer } from "react-icons/fa";
import GlowCard from "./GlowCard";
import { skillGroups } from "../data/portfolio";

// Icon + gradient for each skill group card (keyed by the group label in the data file).
const groupStyles = {
  Cloud: { icon: FaCloud, accent: "from-blue-500 to-indigo-500" },
  "Containers & orchestration": { icon: FaCubes, accent: "from-indigo-500 to-purple-500" },
  "Infrastructure as code": { icon: FaServer, accent: "from-purple-500 to-pink-500" },
  "CI/CD & observability": { icon: FaCodeBranch, accent: "from-pink-500 to-rose-500" },
  default: { icon: FaCubes, accent: "from-blue-500 to-pink-500" },
};

// Icon grid: cloud, orchestration, IaC, HashiCorp, CI/CD, observability, scripting.
const technologies = [
  { name: "AWS", icon: FaAws, color: "text-orange-400" },
  { name: "Oracle Cloud", icon: SiOracle, color: "text-red-500" },
  { name: "DigitalOcean", icon: SiDigitalocean, color: "text-blue-500" },
  { name: "Kubernetes", icon: SiKubernetes, color: "text-blue-500" },
  { name: "Docker", icon: SiDocker, color: "text-sky-500" },
  { name: "Helm", icon: SiHelm, color: "text-sky-300" },
  { name: "Nomad", icon: SiNomad, color: "text-emerald-400" },
  { name: "Terraform", icon: SiTerraform, color: "text-purple-500" },
  { name: "Ansible", icon: SiAnsible, color: "text-red-500" },
  { name: "Vault", icon: SiVault, color: "text-yellow-400" },
  { name: "Consul", icon: SiConsul, color: "text-rose-500" },
  { name: "Traefik", icon: SiTraefikproxy, color: "text-cyan-400" },
  { name: "Nginx", icon: SiNginx, color: "text-green-500" },
  { name: "GitHub Actions", icon: SiGithubactions, color: "text-blue-400" },
  { name: "Jenkins", icon: SiJenkins, color: "text-red-400" },
  { name: "SonarQube", icon: SiSonarqube, color: "text-sky-400" },
  { name: "Trivy", icon: SiTrivy, color: "text-indigo-400" },
  { name: "Prometheus", icon: SiPrometheus, color: "text-orange-500" },
  { name: "Grafana", icon: SiGrafana, color: "text-orange-400" },
  { name: "Linux", icon: SiLinux, color: "text-yellow-300" },
  { name: "Bash", icon: SiGnubash, color: "text-green-400" },
  { name: "Python", icon: SiPython, color: "text-blue-400" },
  { name: "FastAPI", icon: SiFastapi, color: "text-teal-400" },
  { name: "Git", icon: SiGit, color: "text-orange-600" },
];

const variants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const Tech = () => {
  return (
    <div
      id="tech"
      className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-16 py-24 md:gap-24"
    >
      <motion.h2
        variants={variants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-light text-white md:text-6xl"
      >
        Technologies
      </motion.h2>
      <div className="flex flex-wrap items-center justify-center gap-10 p-5">
        {technologies.map(({ name, icon: Icon, color }) => (
          <motion.div
            key={name}
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            title={name}
          >
            <Icon
              role="img"
              aria-label={name}
              className={`text-[80px] transition-all duration-300 hover:-translate-y-5 sm:text-[100px] md:text-[120px] ${color}`}
            />
          </motion.div>
        ))}
      </div>
      <div className="grid w-full max-w-[1100px] grid-cols-1 gap-6 px-4 md:grid-cols-2">
        {skillGroups.map(({ label, items }, index) => {
          const { icon: GroupIcon, accent } =
            groupStyles[label] ?? groupStyles.default;
          return (
            <motion.div
              key={label}
              variants={variants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlowCard>
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg shadow-indigo-900 ${accent}`}
                  >
                    <GroupIcon className="text-lg text-white" />
                  </span>
                  <h3 className="text-xl font-semibold text-white">{label}</h3>
                  <span className="ml-auto rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-gray-400">
                    {items.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-gray-200 transition-colors duration-300 hover:border-indigo-400/60 hover:bg-indigo-500/15 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Tech;
