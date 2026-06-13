export const experiences = [
  {
    company: "UKG",
    role: "Software Engineer II",
    duration: "Jul 2025 – Present",

    description:
      "Building enterprise-scale platform services powering workforce management products used globally.",

    achievements: [
      "Built platform-wide Kafka messaging framework supporting 1,000+ enterprise tenants",
      "Designed and delivered a Hazelcast-based distributed caching framework, reducing database load by 30% and improving application responsiveness.",
      "Designed and implemented Google Secret Manager integration, securing credentials across platform services and eliminating hardcoded secret management patterns.",
      "Strengthened platform security through vulnerability remediation, dependency upgrades, and secure configuration practices.",
      "Developed tenant lifecycle and deactivation workflows supporting enterprise-scale SaaS tenant management.",
      "Built scalable backend APIs supporting high-concurrency workloads and zero-downtime deployments.",
    ],

    technologies:
      "Java, Spring Boot, Kafka, Hazelcast, Kubernetes, GCP, OpenTelemetry",
  },

  {
    company: "Cognizant",
    role: "Software Engineer",
    duration: "Aug 2021 – Jun 2025",

    description:
      "Developed enterprise insurance and financial systems while leading modernization initiatives.",

    achievements: [
      "Decomposed a monolithic application into 4 domain-driven microservices, improving maintainability and deployment flexibility.",
      "Reduced API response times by 40%",
      "Optimized MySQL queries and indexing strategies to improve application performance and scalability.",
      "Designed and implemented AWS-based cloud solutions supporting enterprise insurance workloads.",
      "Built automated CI/CD pipelines reducing deployment effort and improving release reliability.",
      "Mentored junior engineers",
    ],

    technologies:
      "Java, Spring Boot, AWS, Docker, Jenkins, MySQL",
  },
];