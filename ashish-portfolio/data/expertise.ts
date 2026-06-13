export type IconName =
  | "workflow"
  | "database"
  | "shield"
  | "cloud"
  | "server"
  | "cpu";

export interface ExpertiseItem {
  title: string;
  icon: IconName;
  description: string;
}

export const expertise: ExpertiseItem[] = [
  {
    title: "Event-Driven Systems",
    icon: "workflow",
    description:
      "Kafka-based messaging frameworks, asynchronous workflows, and multi-tenant event processing.",
  },
  {
    title: "Distributed Caching",
    icon: "database",
    description:
      "Hazelcast-powered caching, database offloading, cache invalidation, and high availability.",
  },
  {
    title: "Platform Security",
    icon: "shield",
    description:
      "Secret management, authentication integration, secure credentials, and platform hardening.",
  },
  {
    title: "Cloud-Native Engineering",
    icon: "cloud",
    description:
      "Kubernetes, GCP, observability, automation, and scalable backend deployments.",
  },
];