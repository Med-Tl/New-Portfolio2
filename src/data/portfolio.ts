export const profile = {
  name: 'Tlili Mohamed',
  brand: 'TM.DevOps',
  role: 'DevOps Engineer & Cloud Architect',
  tagline:
    'Passionate about automating deployments, monitoring distributed systems, and building scalable cloud infrastructure. Transforming complex problems into elegant solutions through DevOps practices.',
  email: 'hammatlili666@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohamed-tlili11',
  github: 'https://github.com/Med-Tl',
  gitlab: 'https://gitlab.com/Med-Tl',
  linktree: 'https://linktr.ee/mohamed-tlili11',
  location: 'Kairouan, Tunisia',
  resumeUrl:
    'https://drive.google.com/file/d/1x5yPCvC0CjkS3dfaUsu7HkxOqp9Aznh4/view',
};

export interface SkillGroup {
  title: string;
  icon: 'pipeline' | 'cloud' | 'shield' | 'code' | 'network';
  skills: { name: string; level: number }[];
}

type SkillIconName =
  | 'jenkins'
  | 'gitlab'
  | 'docker'
  | 'kubernetes'
  | 'terraform'
  | 'aws'
  | 'linux'
  | 'tomcat'
  | 'bash'
  | 'windows'
  | 'activedirectory'
  | 'prometheus'
  | 'grafana'
  | 'sonarqube'
  | 'owasp'
  | 'java'
  | 'git'
  | 'maven'
  | 'gns3'
  | 'eveng'
  | 'vpn'
  | 'dhcp';

export const skillIconMap: Record<string, SkillIconName> = {
  Jenkins: 'jenkins',
  'GitLab CI': 'gitlab',
  Docker: 'docker',
  Kubernetes: 'kubernetes',
  Terraform: 'terraform',
  AWS: 'aws',
  'Linux (Ubuntu)': 'linux',
  Tomcat: 'tomcat',
  'Bash Scripting': 'bash',
  'Windows Server': 'windows',
  'Active Directory': 'activedirectory',
  Prometheus: 'prometheus',
  Grafana: 'grafana',
  SonarQube: 'sonarqube',
  'OWASP ZAP': 'owasp',
  Java: 'java',
  Git: 'git',
  Maven: 'maven',
  GNS3: 'gns3',
  'EVE-NG': 'eveng',
  VPN: 'vpn',
  DHCP: 'dhcp',
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'DevOps & CI/CD',
    icon: 'pipeline',
    skills: [
      { name: 'Jenkins', level: 90 },
      { name: 'GitLab CI', level: 90 },
      { name: 'Docker', level: 85 },
      { name: 'Kubernetes', level: 80 },
      { name: 'Terraform', level: 85 },
    ],
  },
  {
    title: 'Cloud & Systems',
    icon: 'cloud',
    skills: [
      { name: 'AWS', level: 85 },
      { name: 'Linux (Ubuntu)', level: 90 },
      { name: 'Tomcat', level: 80 },
      { name: 'Bash Scripting', level: 85 },
      { name: 'Windows Server', level: 80 },
      { name: 'Active Directory', level: 75 },
    ],
  },
  {
    title: 'Monitoring & Security',
    icon: 'shield',
    skills: [
      { name: 'Prometheus', level: 85 },
      { name: 'Grafana', level: 80 },
      { name: 'SonarQube', level: 75 },
      { name: 'OWASP ZAP', level: 70 },
    ],
  },
  {
    title: 'Networking & Infrastructure',
    icon: 'network',
    skills: [
      { name: 'GNS3', level: 85 },
      { name: 'EVE-NG', level: 80 },
      { name: 'VPN', level: 80 },
      { name: 'DHCP', level: 85 },
    ],
  },
  {
    title: 'Development',
    icon: 'code',
    skills: [
      { name: 'Java', level: 75 },
      { name: 'Git', level: 90 },
      { name: 'Maven', level: 80 },
    ],
  },
];

export type CertStatus = 'earned' | 'in-progress';

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  status: CertStatus;
  verifyUrl?: string;
}

export const certifications: Certification[] = [
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Currently in Progress',
    description:
      'Foundational course covering AWS cloud concepts, services, security, architecture, pricing, and support.',
    status: 'in-progress',
  },
  {
    title: 'AWS Cloud Quest: Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: 'July 06, 2025',
    description: 'Interactive cloud learning experience covering AWS fundamentals.',
    status: 'earned',
    verifyUrl: 'https://www.credly.com/badges/96f02239-d772-4d7d-969e-028413e7907b',
  },
  {
    title: 'Ultimate Terraform and OpenTofu',
    issuer: 'Udemy : Gourav Shah',
    date: 'July 24, 2025',
    description: 'Practical training in Infrastructure as Code (IaC) using Terraform.',
    status: 'earned',
    verifyUrl: 'https://www.udemy.com/certificate/UC-ece23408-2e66-460d-9392-b06a9620d1e5/',
  },
  {
    title: 'Introduction to Linux Forensics',
    issuer: 'Udemy : Digital Dojo',
    date: 'February 27, 2025',
    description: 'Comprehensive introduction to Linux forensics techniques.',
    status: 'earned',
    verifyUrl: 'https://www.udemy.com/certificate/UC-d20828d9-878b-4c56-82b8-4efea4cfe17c/',
  },
  {
    title: 'CCNA: Enterprise Networking, Security & Automation',
    issuer: 'Cisco Networking Academy',
    date: 'December 4, 2024',
    description: 'Advanced networking concepts including design and security.',
    status: 'earned',
    verifyUrl: 'https://www.credly.com/badges/b2e6c143-5470-493a-b06d-f4b253f3a7aa',
  },
  {
    title: 'CCNA: Introduction to Networking',
    issuer: 'Cisco Networking Academy',
    date: 'November 27, 2024',
    description: 'Fundamental networking concepts, protocols, and technologies.',
    status: 'earned',
    verifyUrl: 'https://www.credly.com/badges/387a9a9a-7b5b-4c86-87eb-6bf396f02c5b/linked_in_profile',
  },
  {
    title: 'Git and GitHub',
    issuer: 'DataScience',
    date: 'November 9, 2024',
    description: 'Version control fundamentals and best practices.',
    status: 'earned',
    verifyUrl: 'https://learn.365datascience.com/certificates/CC-0437B90948/',
  },
  {
    title: 'Junior Cybersecurity Analyst Pathway',
    issuer: 'Cisco Networking Academy',
    date: 'June 22, 2024',
    description: 'Cybersecurity fundamentals, threat analysis, and response.',
    status: 'earned',
    verifyUrl: 'https://www.credly.com/badges/a6694be5-cebc-41ee-85d6-152dc6a44910',
  },
  {
    title: 'KodeKloud Engineer – Docker (Level 1)',
    issuer: 'KodeKloud',
    date: 'January 2026',
    description:
      'Hands-on Docker certification covering container fundamentals, image creation, container lifecycle, and Docker-based workflows.',
    status: 'earned',
    verifyUrl: 'https://engineer.kodekloud.com/certificate-verification/24ab5db1-3c2f-498b-a2c4-9263237b9cb7',
  },
  {
    title: 'KodeKloud Engineer – Jenkins (Level 1)',
    issuer: 'KodeKloud',
    date: 'January 2026',
    description:
      'Practical Jenkins certification focusing on CI/CD pipelines, job configuration, automation, and DevOps best practices.',
    status: 'earned',
    verifyUrl: 'https://engineer.kodekloud.com/certificate-verification/e4dd2f14-7090-4043-bb99-387f61239f9a',
  },
];

export interface Project {
  title: string;
  context: string;
  description: string;
  tech: string[];
  caseStudy?: boolean;
  githubUrl?: string;
  gallery?: { src: string; label: string; alt: string }[];
  /** Optional detail paragraphs shown in the case study view, keyed by role. */
  caseStudyDetails?: {
    challenge: string;
    approach: string;
    outcome: string;
  };
}

export const projects: Project[] = [
  {
    title: 'Inventory Dashboard Web App',
    context: 'Personal Enterprise Project',
    description:
      'Designed to manage inventory and sales for small businesses. Developed in Java 17 using Maven with a JSP front-end and deployed on Tomcat. Demonstrates full DevOps practices including CI/CD, security scanning, and monitoring.',
    tech: ['Java 17', 'Tomcat', 'Maven', 'JSP', 'Docker'],
    caseStudy: true,
    githubUrl: 'https://github.com/Med-Tl/Inventory-Dashboard',
    gallery: [
      { src: '/projects/jenkins2.png', label: 'Jenkins pipeline', alt: 'Jenkins inventory dashboard pipeline stages' },
      { src: '/projects/inv2.png', label: 'Application landing page', alt: 'Inventory application landing page' },
      { src: '/projects/dashboard2.png', label: 'Inventory dashboard', alt: 'Inventory dashboard with products and sales' },
      { src: '/projects/sonarqube2.png', label: 'SonarQube analysis', alt: 'SonarQube project analysis dashboard' },
      { src: '/projects/sales2.png', label: 'Sales management', alt: 'Inventory application sales management screen' },
    ],
    caseStudyDetails: {
      challenge:
        'Small businesses need a simple, reliable way to track inventory and sales without expensive software or manual spreadsheets.',
      approach:
        'Built a Java 17 application with Maven, a JSP front-end, and Tomcat as the application server, then wrapped it in full DevOps practices: CI/CD automation, security scanning, and monitoring.',
      outcome:
        'A production-ready inventory dashboard demonstrating the complete delivery lifecycle — from source code to a monitored, automatically deployed application.',
    },
  },
  {
    title: 'Secure DevSecOps Pipeline',
    context: 'Personal Enterprise Project',
    description:
      'Implemented a comprehensive secure CI/CD pipeline. Features include automated deployment to Tomcat 9, SAST analysis with SonarQube, DAST with OWASP ZAP, and full observability using Prometheus and Grafana on Ubuntu VMs.',
    tech: ['Jenkins', 'SonarQube', 'OWASP ZAP', 'Grafana', 'Prometheus'],
    caseStudy: true,
    githubUrl: 'https://github.com/Med-Tl/easy',
    gallery: [
      { src: '/projects/jenkins.png', label: 'Tomcat security pipeline', alt: 'Jenkins Tomcat security pipeline stage view' },
      { src: '/projects/grafana.png', label: 'Grafana monitoring', alt: 'Grafana infrastructure monitoring dashboard' },
      { src: '/projects/sonarqube.png', label: 'SonarQube quality gate', alt: 'SonarQube quality gate project list' },
    ],
    caseStudyDetails: {
      challenge:
        'Delivering code fast is not enough — pipelines must catch vulnerabilities before they reach production, and running systems must stay observable.',
      approach:
        'Implemented a secure CI/CD pipeline on Ubuntu VMs: automated deployment to Tomcat 9, static analysis with SonarQube (SAST), dynamic scanning with OWASP ZAP (DAST), and full observability with Prometheus and Grafana.',
      outcome:
        'Every build is tested, scanned, deployed, and monitored automatically — security and visibility are built into the pipeline, not bolted on afterwards.',
    },
  },
  {
    title: 'CI/CD Automation for Web Apps',
    context: 'IT-Gate',
    description:
      'Developed a complete CI/CD pipeline for microservices-based web applications. Deployed front-end and back-end services in a Kubernetes cluster, integrated Docker for containerization, and implemented GitLab CI for continuous integration and delivery.',
    tech: ['GitLab CI/CD', 'Docker', 'Kubernetes', 'Helm', 'ArgoCD'],
    caseStudy: true,
    githubUrl: 'https://gitlab.com/Med-Tl/pfe-frontend',
    caseStudyDetails: {
      challenge:
        'Microservices need a repeatable delivery process that can build, package, and deploy front-end and back-end services without manual handoffs.',
      approach:
        'Created a GitLab CI/CD workflow around Docker images, Kubernetes deployments, Helm packaging, and ArgoCD GitOps synchronization for the application services.',
      outcome:
        'A consistent delivery path from commit to Kubernetes, reducing manual deployment work and making releases easier to reproduce and operate.',
    },
  },
  {
    title: 'Secure Corporate Network Design',
    context: 'Tunisie Telecom',
    description:
      "Designed and simulated a secure enterprise network using Packet Tracer for Tunisie Telecom's branch office, including inter-VLAN routing, DHCP services, and OSPF-based WAN connections between branches.",
    tech: ['Cisco Packet Tracer', 'OSPF', 'VLAN', 'DHCP', 'Network Security'],
  },
  {
    title: 'Terraform IaC for AWS Infrastructure',
    context: 'Private Project',
    description:
      'Created reusable Terraform modules to provision AWS infrastructure (EC2, RDS, S3) in a DevOps project. Managed resources using code and automated deployments to ensure consistency and scalability.',
    tech: ['Terraform', 'AWS EC2', 'RDS', 'S3', 'GitLab CI/CD'],
  },
  {
    title: 'Local DevOps CI/CD Pipeline',
    context: 'ISET Kairouan',
    description:
      'Built a complete local DevOps pipeline from scratch — CI with Jenkins, Maven, SonarQube, and Docker; CD with ArgoCD, Helm, and Kubernetes. Integrated full observability stack with Prometheus, Grafana, and ELK.',
    tech: ['Jenkins', 'Maven', 'SonarQube', 'Docker', 'ArgoCD', 'Helm', 'Kubernetes', 'Prometheus'],
    caseStudy: true,
    githubUrl: 'https://github.com/Med-Tl/devops-demo-project',
    gallery: [
      { src: '/projects/devops-demo-project.gif', label: 'DevOps pipeline demo', alt: 'Animated DevOps pipeline demonstration' },
    ],
    caseStudyDetails: {
      challenge:
        'Recreate an industry-grade delivery pipeline on local hardware, covering continuous integration, continuous delivery, and observability end to end.',
      approach:
        'CI stage: Jenkins orchestrates Maven builds, SonarQube quality gates, and Docker image builds. CD stage: ArgoCD deploys Helm-packaged services to a local Kubernetes cluster. Observability: Prometheus, Grafana, and the ELK stack.',
      outcome:
        'A complete from-scratch pipeline where every commit flows through build, quality, containerization, and GitOps delivery to a running Kubernetes cluster with full monitoring.',
    },
  },
  {
    title: 'WatchLAN – Network Monitoring Tool',
    context: 'Personal Project',
    description:
      'Developed a Python-based FastAPI network monitoring service that scans local subnets and exports metrics to Prometheus, enabling Grafana dashboards for proactive network visibility.',
    tech: ['Python', 'FastAPI', 'Prometheus', 'Grafana', 'Networking'],
    caseStudy: true,
    githubUrl: 'https://github.com/Med-Tl/WatchLAN',
    caseStudyDetails: {
      challenge:
        'Home and small-office networks have no easy way to answer basic questions: what devices are connected, and is anything misbehaving?',
      approach:
        'Developed a Python FastAPI service that scans local subnets and exports device metrics to Prometheus, with Grafana dashboards on top for proactive visibility.',
      outcome:
        'Live network dashboards that surface connected devices and network health at a glance, turning an invisible part of the infrastructure into monitored, alertable metrics.',
    },
  },
  {
    title: 'Sécurité Offensive & Défensive (SOC/SOAR)',
    context: 'Security Project',
    description:
      'Built offensive and defensive security capabilities: SIEM with Wazuh, IDS/IPS with Suricata, and SOAR workflow automation with n8n. Performed security audits, penetration tests (Kali Linux, Metasploit, OWASP ZAP, OWASP Top 10), CVSS scoring, and brute-force attack simulations, plus access hardening with pfSense firewall.',
    tech: [
      'Wazuh',
      'Suricata',
      'SOAR',
      'n8n',
      'CyberOps',
      'Kali Linux',
      'Metasploit',
      'OWASP ZAP',
      'CVSS',
      'pfSense',
    ],
    caseStudy: true,
    caseStudyDetails: {
      challenge:
        'Security teams need both sides of the discipline: detecting and responding to threats (defensive) and understanding attacker techniques (offensive).',
      approach:
        'Defensive side: SIEM with Wazuh, IDS/IPS with Suricata, SOAR workflow automation with n8n, pfSense firewall, and access hardening. Offensive side: security audits and penetration tests with Kali Linux, Metasploit, and OWASP ZAP against the OWASP Top 10, with CVSS-based severity scoring and brute-force attack simulations.',
      outcome:
        'A complete SOC/SOAR practice ground — threats are detected, scored, correlated, and automated into response workflows, validated by real attack simulations.',
    },
  },
  {
    title: 'Kubernetes Microservices Platform (PFE)',
    context: 'MTNIMA — Mauritanie',
    description:
      'Designed and deployed a production-ready Kubernetes platform for the Mauritanian Ministry of Digital Transformation. 3-tier microservices architecture (React frontend, Python Flask API, PostgreSQL 15) fully containerized with Docker multi-stage builds and orchestrated on a Highly Available Kubernetes cluster. CI/CD pipeline automates build, Trivy security scan, Kubernetes deployment, and cluster report on every commit.',
    tech: [
      'Kubernetes (HA)',
      'Docker',
      'GitLab CI/CD',
      'Python Flask',
      'React 18',
      'PostgreSQL 15',
      'Helm',
      'Prometheus',
      'Grafana',
      'cAdvisor',
      'Node Exporter',
      'NGINX Ingress',
      'Calico CNI',
      'Trivy',
    ],
    caseStudy: true,
    caseStudyDetails: {
      challenge:
        'The Ministry\'s existing infrastructure relied on manual deployments with no CI/CD, no high availability, and no monitoring — creating risks of downtime, slow releases, and undetected vulnerabilities before production.',
      approach:
        'Built a Highly Available Kubernetes cluster (kubeadm, Calico CNI). Containerized a 3-tier microservices app (React + Flask + PostgreSQL) with Docker multi-stage Dockerfiles and Helm charts. Set up GitLab CI/CD with 4 automated stages: build Docker images → Trivy security scan → Kubernetes deploy → cluster status report. Full observability stack: Prometheus + Grafana + Node Exporter + cAdvisor, all orchestrated via Docker Compose. Used NGINX Ingress Controller and Kubernetes RBAC Secrets for secure access.',
      outcome:
        'A validated, near-production Kubernetes platform: every commit automatically builds, scans for vulnerabilities, deploys to the cluster, and reports pod/service status. Load tests confirmed scalability; HA tests confirmed auto-healing. The Ministry received a fully documented, maintainable DevOps infrastructure.',
    },
  },
  {
    title: 'CloudSheet App',
    context: 'Private Project',
    description:
      'Enhanced a cloud-based password management application using Supabase and Netlify, implementing secure authentication, database integration, and cloud deployment.',
    tech: ['Supabase', 'Netlify', 'Authentication', 'Cloud Security'],
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Projects', href: '#projects' },
  { label: 'Hire Me', href: '#contact' },
];
