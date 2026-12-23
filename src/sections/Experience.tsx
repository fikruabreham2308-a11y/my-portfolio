
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  BrainCircuit,
  GraduationCap,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "Full-Stack Development",
    description: "3 years of experience.",
    status: "3 YEARS EXPERIENCE",
    icon: Code2,
    className: "experience-purple",
  },
  {
    number: "02",
    title: "Android Development",
    description:
      "Currently learning and developing mobile applications.",
    status: "IN PROGRESS",
    icon: Smartphone,
    className: "experience-blue",
  },
  {
    number: "03",
    title: "AI & Machine Learning",
    description:
      "Currently learning and developing projects.",
    status: "IN PROGRESS",
    icon: BrainCircuit,
    className: "experience-gold",
  },
  {
    number: "04",
    title: "Software Engineering",
    description:
      "4th-year student at Wachemo University.",
    status: "4TH YEAR STUDENT",
    icon: GraduationCap,
    className: "experience-green",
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
    y: 35,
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

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="experience-eyebrow">
            MY PROFESSIONAL JOURNEY
          </span>

          <h2>
            Experience & <span>Development</span>
          </h2>

          <p>
            My journey in software development, continuous
            learning, and building practical technology solutions.
          </p>
        </motion.div>

        <motion.div
          className="experience-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <motion.article
                className={`experience-card ${experience.className}`}
                key={experience.number}
                variants={cardVariants}
              >
                <div className="experience-card-top">
                  <span className="experience-number">
                    {experience.number}
                  </span>

                  <div className="experience-icon">
                    <Icon size={25} />
                  </div>
                </div>

                <h3>{experience.title}</h3>

                <p>{experience.description}</p>

                <div className="experience-status">
                  <span className="experience-status-dot" />
                  {experience.status}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
