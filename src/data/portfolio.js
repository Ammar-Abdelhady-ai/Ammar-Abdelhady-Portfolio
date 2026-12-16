// All site content lives here. Facts come from Ammar's CV and GitHub; nothing is invented.

export const profile = {
  name: "Ammar Abdelhady",
  title: "DevOps Engineer",
  tagline:
    "I build and run the cloud infrastructure that teams ship to: AWS and Oracle Cloud, Kubernetes and Nomad, Terraform and Ansible, with monitoring that shows what's happening in production.",
  email: "ammarabdelhady8@gmail.com",
  github: "https://github.com/Ammar-Abdelhady-ai",
  linkedin: "https://www.linkedin.com/in/ammar-abdelhady-ab1b121b3/",
  // Set to a public link to your CV (e.g. a Google Drive "anyone with the link" URL) to show the Resume button.
  resume: null,
};

export const about = [
  "DevOps Engineer with hands-on experience in cloud infrastructure, automation, CI/CD and container orchestration. AWS Certified Solutions Architect – Associate and Oracle Cloud Infrastructure Certified Architect Associate.",
  "At Dafa I design and run infrastructure on AWS and Oracle Cloud: Terraform and Ansible for provisioning, Kubernetes and HashiCorp Nomad for workloads, CI/CD pipelines for delivery, and Prometheus, Grafana and Loki for monitoring. Part-time, I run Snaporder's platform on DigitalOcean with Nomad, Vault, Consul and Traefik.",
  "I came to DevOps from AI. I hold a B.Sc. in Artificial Intelligence and worked as an MLOps Engineer, so I'm at home getting ML and LLM applications into production.",
];

export const experience = [
  {
    id: "dafa",
    title: "DevOps Engineer",
    company: "Dafa",
    url: "https://www.linkedin.com/company/dafa-sa/",
    location: "6th of October, Egypt",
    startDate: "Apr 2025",
    endDate: "Present",
    summary:
      "Design, build and run scalable, secure infrastructure and deployment workflows on AWS and Oracle Cloud.",
    points: [
      "Provision cloud infrastructure (networking, compute, security) on AWS and Oracle Cloud with Terraform, and manage configuration with Ansible.",
      "Run containerized workloads on Docker, Kubernetes and HashiCorp Nomad.",
      "Build and maintain automated CI/CD pipelines for application delivery.",
      "Implement monitoring, logging, metrics and alerting with Prometheus, Grafana and Loki.",
      "Handle infrastructure security, access control, reverse proxies, DNS and network configuration.",
      "Troubleshoot production issues and improve availability and performance.",
    ],
  },
  {
    id: "snaporder",
    title: "DevOps Engineer (Part-time)",
    company: "Snaporder",
    url: null,
    location: "Remote",
    startDate: "May 2026",
    endDate: "Present",
    points: [
      "Run cloud infrastructure on DigitalOcean, provisioned with Terraform.",
      "Deploy and orchestrate containerized applications with Docker and HashiCorp Nomad.",
      "Manage secrets with HashiCorp Vault and service discovery with Consul.",
      "Route traffic with Traefik, including domain-based routing.",
      "Set up monitoring and deployment automation for consistent releases.",
    ],
  },
  {
    id: "arkedia",
    title: "MLOps Engineer",
    company: "Arkedia Development",
    url: "https://www.linkedin.com/company/arkedia-dev/",
    location: "Remote",
    startDate: "Nov 2023",
    endDate: "Sep 2024",
    points: [
      "Built and managed Kubernetes clusters with kubeadm and automated their configuration with Ansible.",
      "Developed and deployed ML and LLM applications to production as Docker containers on Kubernetes.",
      "Built Python services and APIs with FastAPI for model deployment and integration.",
      "Implemented CI/CD pipelines with GitHub Actions for builds, tests and deployments.",
      "Configured monitoring for application health, resource use and infrastructure performance.",
    ],
  },
  {
    id: "epsilon",
    title: "Data Science Trainee",
    company: "Epsilon AI",
    url: null,
    location: "6th of October, Egypt",
    startDate: "Aug 2020",
    endDate: "Nov 2020",
    points: [
      "Cleaned and analyzed data, engineered features and trained ML models in Python.",
      "Deployed model APIs to the cloud and built Streamlit demos.",
    ],
  },
];

export const projects = [
  {
    id: "ticketshappy",
    name: "Ticketshappy",
    subtitle: "Kubernetes platform for a ticketing system",
    company: "Dafa",
    role: "DevOps Engineer",
    dates: "Jul 2025 – Aug 2025",
    image: null,
    links: [],
    description:
      "A full-stack ticketing solution for the Saudi Ministry of Sports: a .NET backend (Swagger, WebSocket), an Angular frontend and Microsoft SQL Server with database replicas, all running on Kubernetes.",
    highlights: [
      "Automated infrastructure provisioning with Ansible, including security hardening.",
      "Set up autoscaling, load balancing, Ingress and an Ingress controller for high availability.",
      "Built monitoring with Prometheus, Grafana, Loki and Promtail, with custom dashboards.",
    ],
    technologies: ["Kubernetes", "Helm", "Terraform", "Ansible", "Docker", "Prometheus", "Grafana", "Loki", "AWS"],
  },
  {
    id: "gitops",
    name: "GitOps on AWS",
    subtitle: "Terraform, EKS and Helm, delivered through GitHub Actions",
    dates: "Jan 2025 – Feb 2025",
    image: null,
    links: [{ label: "Repository", url: "https://github.com/Ammar-Abdelhady-ai/GitOps" }],
    description:
      "Terraform builds an AWS VPC and EKS cluster through GitHub Actions; a separate deployment branch ships the application with Helm and Ansible.",
    highlights: [
      "Infrastructure as code for networking and the EKS cluster.",
      "Branch-based flow: stage and main branches for infrastructure, a deployment branch for the app.",
    ],
    technologies: ["Terraform", "AWS EKS", "Kubernetes", "Helm", "Ansible", "GitHub Actions"],
  },
  {
    id: "nti",
    name: "NTI Final Project",
    subtitle: "End-to-end CI/CD on AWS",
    dates: "2024",
    image: null,
    links: [{ label: "Repository", url: "https://github.com/Ammar-Abdelhady-ai/FinalProject_NTI" }],
    description:
      "A MERN to-do app taken through the full DevOps lifecycle: built by Jenkins, scanned with Trivy, pushed to AWS ECR and deployed to Kubernetes.",
    highlights: [
      "Terraform modules for the VPC, EKS, security groups, ECR, S3 and AWS Backup.",
      "Ansible playbooks that install Jenkins, Nexus, SonarQube and the CloudWatch agent.",
    ],
    technologies: ["Jenkins", "Trivy", "AWS ECR", "Kubernetes", "Terraform", "Ansible", "Docker"],
  },
  {
    id: "kubedock",
    name: "KubeDock",
    subtitle: "A multi-tier Java app from Docker Compose to Kubernetes",
    image: null,
    links: [{ label: "Repository", url: "https://github.com/Ammar-Abdelhady-ai/KubeDock" }],
    description:
      "Tomcat, MySQL, Memcached, RabbitMQ and Nginx containerized with Docker Compose for local development and deployed with Kubernetes manifests.",
    highlights: [
      "Jenkins pipeline with build, unit and integration tests, SonarQube analysis and Nexus publishing.",
    ],
    technologies: ["Docker Compose", "Kubernetes", "Jenkins", "SonarQube", "Nexus", "Ansible"],
  },
  {
    id: "heartbeat",
    name: "Heartbeat Classification MLOps",
    subtitle: "Serving an ML model on Kubernetes",
    image: null,
    links: [
      {
        label: "Repository",
        url: "https://github.com/Ammar-Abdelhady-ai/Dangerous-Heartbeat-Classification-MLOps",
      },
    ],
    description:
      "A heartbeat classification model served as a FastAPI API, containerized with Docker and deployed to Kubernetes.",
    highlights: [],
    technologies: ["FastAPI", "Docker", "Kubernetes", "Python"],
  },
  {
    id: "jobmatcher",
    name: "JobMatcher",
    subtitle: "Intelligent job matching",
    dates: "May 2024",
    image: null,
    links: [
      { label: "Repository", url: "https://github.com/Ammar-Abdelhady-ai/JobMatcher-Intelligent-Job-Matching-System" },
      { label: "Live demo", url: "https://huggingface.co/spaces/MoRa2001/Job-Matcher-Intelligent" },
    ],
    description:
      "Scrapes LinkedIn, Indeed, Bayt and Wuzzuf, summarizes a CV with transformer models, and ranks jobs by cosine similarity.",
    highlights: [],
    technologies: ["Python", "Transformers", "Selenium", "FastAPI", "Streamlit"],
  },
];

// Skill groups shown as cards under the icon grid.
export const skillGroups = [
  {
    label: "Cloud",
    items: ["AWS", "Oracle Cloud (OCI)", "DigitalOcean", "Networking & security", "DNS"],
  },
  {
    label: "Containers & orchestration",
    items: ["Docker", "Kubernetes (kubeadm, EKS)", "Helm", "HashiCorp Nomad"],
  },
  {
    label: "Infrastructure as code",
    items: ["Terraform", "Ansible", "HashiCorp Vault", "HashiCorp Consul"],
  },
  {
    label: "CI/CD & observability",
    items: ["GitHub Actions", "Jenkins", "GitOps", "SonarQube", "Trivy", "Prometheus", "Grafana", "Loki"],
  },
];

export const education = {
  degree: "Bachelor's degree in Artificial Intelligence",
  school: "Kafr El-Sheikh University",
  location: "Egypt",
  dates: "Oct 2019 – May 2023",
  note: "Cumulative GPA: 3.32 / 4.0. Also completed the DevOps & Automation track at the National Telecommunication Institute (NTI).",
};

export const certifications = [
  { name: "AWS Certified Solutions Architect – Associate", issuer: "AWS" },
  { name: "Oracle Cloud Infrastructure Certified Architect Associate", issuer: "Oracle" },
  { name: "Oracle Cloud Infrastructure Certified Foundations Associate", issuer: "Oracle" },
  { name: "HashiCorp Nomad", issuer: "Udemy" },
  { name: "MLOps Tools", issuer: "Udemy" },
  { name: "Data Scientist", issuer: "Epsilon AI" },
  { name: "Artificial Intelligence", issuer: "Huawei" },
  { name: "Big Data", issuer: "Huawei" },
];

// Left empty: add your languages here (e.g. { name: "Arabic", level: "Native" }) to show the Languages card.
export const languages = [];
