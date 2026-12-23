
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Lightbulb,
  Target,
  Sparkles,
  BookOpen,
} from "lucide-react";

const aboutCards = [
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "4th-Year Software Engineering Student at Wachemo University.",
  },
  {
    icon: Code2,
    title: "Development",
    description:
      "Interested in building modern, responsive full-stack web applications.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Exploring Artificial Intelligence, Machine Learning and practical technology solutions.",
  },
  {
    icon: Target,
    title: "My Goal",
    description:
      "To become a skilled full-stack developer through continuous learning and real-world projects.",
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="about-eyebrow">
            <Sparkles size={16} />
            GET TO KNOW ME
          </span>

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            A little introduction about my journey,
            passion and vision.
          </p>
        </motion.div>

        <div className="about-main-grid">

          <motion.div
            className="about-intro-card"
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="about-icon">
              <BookOpen size={27} />
            </div>

            <h3>
              My Journey in Technology
            </h3>

            <p>
              Hello! I'm Fikru Abreham, a Software Engineering
              student at Wachemo University with a strong interest
              in technology and software development.
            </p>

            <p>
              My journey started with learning programming
              fundamentals and gradually expanded into web
              development, databases, backend systems and
              artificial intelligence.
            </p>

            <p>
              I enjoy transforming ideas into practical digital
              solutions. I believe that every project is an
              opportunity to improve my skills, solve problems
              and gain valuable experience.
            </p>

            <p>
              My current focus is becoming a professional
              full-stack developer by building real-world
              applications and continuously improving my
              technical abilities.
            </p>

            <div className="about-highlight">
              <Sparkles size={20} />
              <span>
                Learning today. Building tomorrow.
              </span>
            </div>
          </motion.div>

          <div className="about-cards-grid">
            {aboutCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.article
                  className="about-info-card"
                  key={card.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.12,
                  }}
                  whileHover={{
                    y: -7,
                    transition: { duration: 0.25 },
                  }}
                >
                  <div className="about-card-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{card.title}</h3>

                  <p>{card.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>

        <motion.div
          className="about-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span>MY PHILOSOPHY</span>
          <h3>
            "Great software starts with curiosity,
            grows through learning, and succeeds
            through creativity."
          </h3>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
