import {
  CSS3,
  Docker,
  Git,
  GoogleCloud,
  Grafana,
  HTML5,
  Java,
  Kafka,
  Kubernetes,
  MySQL,
  PostgreSQL,
  React,
  Redis,
  Spring,
  TypeScript,
} from "developer-icons";
import MavenIcon from "@/components/ui/icons/maven.astro";
import IntellijIcon from "@/components/ui/icons/intellij.astro";
import ZipkinIcon from "@/components/ui/icons/zipkin.astro";
import PrometheusIcon from "@/components/ui/icons/prometheus.astro";
import HibernateIcon from "@/components/ui/icons/hibernate.astro";
import JpaIcon from "@/components/ui/icons/jpa.astro";

export const TECH_STACK = [
  // Languages
  {
    title: "Java",
    href: "https://www.java.com/",
    icon: Java,
  },
  {
    title: "TypeScript",
    href: "https://www.typescriptlang.org/",
    icon: TypeScript,
  },
  {
    title: "HTML5",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    icon: HTML5,
  },
  {
    title: "CSS3",
    href: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    icon: CSS3,
  },

  // Frameworks & Libraries
  {
    title: "Spring Boot",
    href: "https://spring.io/projects/spring-boot",
    icon: Spring,
  },
  {
    title: "Spring MVC",
    href: "https://spring.io/projects/spring-framework",
    icon: Spring,
  },
  {
    title: "Spring AI",
    href: "https://spring.io/projects/spring-ai",
    icon: Spring,
  },
  {
    title: "React",
    href: "https://react.dev/",
    icon: React,
  },

  // Databases & Caching
  {
    title: "PostgreSQL",
    href: "https://www.postgresql.org/",
    icon: PostgreSQL,
  },
  {
    title: "MySQL",
    href: "https://www.mysql.com/",
    icon: MySQL,
  },
  {
    title: "Redis",
    href: "https://redis.io/",
    icon: Redis,
  },
  {
    title: "Hibernate ORM",
    href: "https://hibernate.org/orm/",
    icon: HibernateIcon,
  },
  {
    title: "JPA",
    href: "https://jakarta.ee/specifications/persistence/",
    icon: JpaIcon,
  },

  // Messaging
  {
    title: "Apache Kafka",
    href: "https://kafka.apache.org/",
    icon: Kafka,
  },

  // Cloud, DevOps & Observability
  {
    title: "Docker",
    href: "https://www.docker.com/",
    icon: Docker,
  },
  {
    title: "Kubernetes",
    href: "https://kubernetes.io/",
    icon: Kubernetes,
  },
  {
    title: "Google Cloud",
    href: "https://cloud.google.com/",
    icon: GoogleCloud,
  },
  {
    title: "Prometheus",
    href: "https://prometheus.io/",
    icon: PrometheusIcon,
  },
  {
    title: "Grafana",
    href: "https://grafana.com/",
    icon: Grafana,
  },
  {
    title: "Zipkin",
    href: "https://zipkin.io/",
    icon: ZipkinIcon,
  },

  // Tools
  {
    title: "Git",
    href: "https://git-scm.com/",
    icon: Git,
  },
  {
    title: "Maven",
    href: "https://maven.apache.org/",
    icon: MavenIcon,
  },
  {
    title: "IntelliJ IDEA",
    href: "https://www.jetbrains.com/idea/",
    icon: IntellijIcon,
  },
];
