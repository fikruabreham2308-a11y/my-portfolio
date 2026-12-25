
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

import {
  ArrowUpRight,
  ShoppingBag,
  Coffee,
  Building2,
  GraduationCap,
  Sparkles,
  Target,
  Lightbulb,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Furniture Studio",
    image: "/images/project/furniture-studio2.jpg",
    category: "MULTI-VENDOR E-COMMERCE MARKETPLACE",

    problem:
      "Traditional furniture shopping often involves limited product visibility, difficulty comparing furniture options, and disconnected communication between customers, sellers, and delivery teams. Managing products, customer orders, seller activities, and deliveries through separate processes can also make marketplace operations inefficient.",

    solution:
      "Developed Furniture Studio, a multi-vendor furniture marketplace that brings customers, sellers, employees, delivery agents, and administrators into one centralized platform. The application provides product discovery, search and filtering, shopping cart, checkout, order management, seller dashboards, delivery assignments, and administrative controls.",

    value:
      "Centralizes furniture marketplace operations, improves product accessibility, connects multiple business owners with customers, and streamlines order coordination between sellers, employees, delivery agents, and administrators.",

    technologies: ["React", "TypeScript", "Firebase", "CSS"],

    liveUrl: "https://furniture-studio-6ca20.web.app",
    githubUrl:
      "https://github.com/fikruabreham2308-a11y/furniture-studio.git",

    icon: ShoppingBag,
    status: "Developing",
    className: "project-purple",
  },

  {
    number: "02",
    title: "Habesh Buna",
    image: "/images/project/habesh-buna.png",
    category: "BUSINESS MANAGEMENT APPLICATION",

    problem:
      "Managing business information and daily operations manually can make it difficult to organize records, monitor activities, and access important information efficiently.",

    solution:
      "A digital management application designed to organize business information and support more structured daily operations.",

    value:
      "Improves information organization, reduces dependence on manual records, and supports more efficient business management.",

    technologies: ["Web Development", "Digital Management"],

    liveUrl: "",
    githubUrl:
      "https://github.com/fikruabreham2308-a11y/Habesha_Buna.git",

    icon: Coffee,
    status: "Developing",
    className: "project-green",
  },

  {
    number: "03",
    title: "Ogaden Hottel  Management",
    image: "/images/project/ogaden-management.png",
    category: "MANAGEMENT INFORMATION SYSTEM",

    problem:
      "Disorganized records and manual management processes can make it challenging to maintain information, monitor activities, and make timely operational decisions.",

    solution:
      "A centralized management application intended to organize information and simplify the management of day-to-day activities.",

    value:
      "Supports better record organization, easier information access, and more structured management processes.",

    technologies: ["Web Development", "Information Management"],

    liveUrl: "",
    githubUrl:
      "https://github.com/fikruabreham2308-a11y/ogaden-hotel.git",

    icon: Building2,
    status: "Developing",
    className: "project-blue",
  },

  {
    number: "04",
    title: "New Vision School Management",
    image: "/images/project/new-vision-school.png",
    category: "EDUCATION MANAGEMENT SYSTEM",

    problem:
      "Schools may face difficulties managing student information, academic records, attendance, and administrative activities using disconnected or paper-based processes.",

    solution:
      "A digital school management application designed to bring important school information and administrative processes into one organized system.",

    value:
      "Helps improve access to school records, supports administrative efficiency, and makes school information easier to manage.",

    technologies: ["Web Development", "Database Management"],

    liveUrl: "",
    githubUrl: "",

    icon: GraduationCap,
    status: "Developing",
    className: "project-gold",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* SECTION HEADING */}

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="projects-eyebrow">
            <Sparkles size={16} />
            REAL-WORLD PROBLEMS. DIGITAL SOLUTIONS.
          </span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            I build practical software solutions that address real-world
            challenges, improve existing processes, and create meaningful
            value for businesses and organizations.
          </p>
        </motion.div>

        {/* PROJECT CARDS */}

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project) => {
            const ProjectIcon = project.icon;

            return (
              <motion.article
                className={`project-card ${project.className}`}
                variants={cardVariants}
                key={project.number}
                whileHover={{ y: -10 }}
              >

                {/* PROJECT SCREENSHOT */}

                <div className="project-image">
                  <img
                    src={project.image}
                    alt={`${project.title} project screenshot`}
                    loading="lazy"
                  />
                </div>

                {/* PROJECT TOP */}

                <div className="project-card-top">
                  <div className="project-icon">
                    <ProjectIcon size={27} />
                  </div>

                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                {/* PROBLEM */}

                <div className="project-detail">
                  <h4>
                    <Target size={15} />
                    Problem Addressed
                  </h4>

                  <p>{project.problem}</p>
                </div>

                {/* SOLUTION */}

                <div className="project-detail">
                  <h4>
                    <Lightbulb size={15} />
                    Proposed Solution
                  </h4>

                  <p>{project.solution}</p>
                </div>

                {/* PROJECT VALUE */}

                <div className="project-value">
                  <span>PROJECT VALUE</span>
                  <p>{project.value}</p>
                </div>

                {/* TECHNOLOGIES */}

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {/* LIVE DEMO AND GITHUB */}

                <div className="project-links">

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link live-link"
                      aria-label={`View ${project.title} live demo`}
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  ) : (
                    <span
                      className="project-link live-link project-link-disabled"
                      aria-disabled="true"
                      title="Live demo will be available after deployment"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link github-link"
                      aria-label={`View ${project.title} GitHub repository`}
                    >
                      <FaGithub size={16} />
                      GitHub
                    </a>
                  ) : (
                    <span
                      className="project-link github-link project-link-disabled"
                      aria-disabled="true"
                      title="GitHub repository link will be added later"
                    >
                      <FaGithub size={16} />
                      GitHub
                    </span>
                  )}

                </div>

                {/* PROJECT STATUS */}

                <div className="project-card-bottom">
                  <span className="project-status">
                    <span className="status-dot" />
                    {project.status}
                  </span>

                  <span className="project-arrow">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

              </motion.article>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
