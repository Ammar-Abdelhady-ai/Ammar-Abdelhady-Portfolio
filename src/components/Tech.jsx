import {
  FaAws,
  FaCloud,
  FaCodeBranch,
  FaCubes,
  FaServer,
} from "react-icons/fa";
import {
  SiAnsible,
  SiConsul,
  SiDigitalocean,
  SiDocker,
  SiGithubactions,
  SiGrafana,
  SiHelm,
  SiJenkins,
  SiKubernetes,
  SiNomad,
  SiOracle,
  SiPrometheus,
  SiSonarqube,
  SiTerraform,
  SiTrivy,
  SiVault,
} from "react-icons/si";
import { skillGroups } from "../data/portfolio";
import SectionHead from "./SectionHead";

const groupIcons = {
  Cloud: FaCloud,
  "Containers & orchestration": FaCubes,
  "Infrastructure as code": FaServer,
  "CI/CD & observability": FaCodeBranch,
};

const itemIcons = {
  AWS: FaAws,
  "Oracle Cloud (OCI)": SiOracle,
  DigitalOcean: SiDigitalocean,
  Docker: SiDocker,
  "Kubernetes (kubeadm, EKS)": SiKubernetes,
  Helm: SiHelm,
  "HashiCorp Nomad": SiNomad,
  Terraform: SiTerraform,
  Ansible: SiAnsible,
  "HashiCorp Vault": SiVault,
  "HashiCorp Consul": SiConsul,
  "GitHub Actions": SiGithubactions,
  Jenkins: SiJenkins,
  SonarQube: SiSonarqube,
  Trivy: SiTrivy,
  Prometheus: SiPrometheus,
  Grafana: SiGrafana,
};

const Tech = () => {
  return (
    <section
      id="tech"
      aria-labelledby="tech-heading"
      className="mx-auto w-full max-w-container px-5 pb-16 md:px-8 md:pb-24"
    >
      <SectionHead id="tech-heading" title="Stack" />

      <div className="overflow-hidden rounded-card border border-rule bg-paper-2">
        <div className="grid grid-cols-1 gap-px bg-rule md:grid-cols-2">
          {skillGroups.map(({ label, items }) => {
            const GroupIcon = groupIcons[label] ?? FaCubes;
            return (
              <div key={label} className="bg-paper-2 p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-rule bg-paper-3 text-ink-2">
                    <GroupIcon aria-hidden="true" className="text-[18px]" />
                  </span>
                  <h3 className="text-[20px] font-medium leading-[1.2] text-ink">
                    {label}
                  </h3>
                </div>

                <ul className="mt-5 space-y-2.5 text-[16px] text-ink-2">
                  {items.map((item) => {
                    const ItemIcon = itemIcons[item];
                    return (
                      <li key={item} className="flex items-center gap-3">
                        {ItemIcon ? (
                          <ItemIcon
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-ink-2"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="inline-block h-4 w-4 shrink-0"
                          />
                        )}
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-5 text-[15px] text-muted">
        Also: Linux, Bash, Python, FastAPI, Git, Nginx, Traefik.
      </p>
    </section>
  );
};

export default Tech;
