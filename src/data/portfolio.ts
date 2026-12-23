
export interface Service {
  title: string;
  startingAt: string;
  summary: string;
  deliverables: string[];
}

export const services: Service[] = [
  {
    title: "Frontend Development",
    startingAt: "Modern UI",
    summary:
      "Building responsive, attractive and user-friendly websites using modern frontend technologies.",
    deliverables: [
      "React and TypeScript development",
      "Responsive website layouts",
      "Interactive user interfaces",
      "Reusable components",
      "Performance optimization",
    ],
  },

  {
    title: "Backend Development",
    startingAt: "Scalable Systems",
    summary:
      "Developing reliable backend systems, APIs and database integrations for web applications.",
    deliverables: [
      "Node.js backend development",
      "REST API integration",
      "Firebase integration",
      "Database design",
      "Authentication systems",
    ],
  },

  {
    title: "AI & Intelligent Solutions",
    startingAt: "AI Projects",
    summary:
      "Exploring artificial intelligence and integrating intelligent features into practical software applications.",
    deliverables: [
      "Python-based AI development",
      "Machine learning experiments",
      "Image classification systems",
      "AI model integration",
      "Data analysis and visualization",
    ],
  },
];
