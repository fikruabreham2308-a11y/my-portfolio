
import { motion } from "framer-motion";
import { FaJava } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";


import {
  SiHtml5,
  SiCss,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiBootstrap,

  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiFastapi,
  SiSpringboot,
  SiPhp,
  SiLaravel,
  SiNestjs,
  SiPython,

  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiFirebase,
  SiRedis,
  SiSqlite,
  SiSupabase,

  SiGit,
  SiGithub,
  SiPostman,
  SiDocker,
  SiFigma,

  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiTensorflow,
  SiPytorch,
  SiOpencv,
} from "react-icons/si";

import {
  Sparkles,
  Code2,
  Brain,
  Database,
  Server,
  Wrench,
  BrainCircuit,
  
} from "lucide-react";

const skillGroups = [
  // FRONTEND DEVELOPMENT
  {
    title: "Frontend Development",
    description: "Building modern and responsive user interfaces.",
    icon: Code2,
    skills: [
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26", level: "Core" },
      { name: "CSS3", Icon: SiCss, color: "#1572B6", level: "Core" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E", level: "Learning" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6", level: "Learning" },
      { name: "React", Icon: SiReact, color: "#61DAFB", level: "Learning" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#FFFFFF", level: "Learning" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4", level: "Learning" },
      { name: "Bootstrap", Icon: SiBootstrap, color: "#7952B3", level: "Learning" },
    ],
  },

  // BACKEND DEVELOPMENT
  {
    title: "Backend Development",
    description: "Developing server-side applications, APIs and business logic.",
    icon: Server,
    skills: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#68A063", level: "Learning" },
      { name: "Express.js", Icon: SiExpress, color: "#FFFFFF", level: "Learning" },
      { name: "Python", Icon: SiPython, color: "#3776AB", level: "Learning" },
      { name: "Django", Icon: SiDjango, color: "#092E20", level: "Learning" },
      { name: "FastAPI", Icon: SiFastapi, color: "#009688", level: "Learning" },
      { name: "Java", Icon: FaJava, color: "#ED8B00", level: "Learning" },
      { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F", level: "Learning" },
      { name: "PHP", Icon: SiPhp, color: "#777BB4", level: "Learning" },
      { name: "Laravel", Icon: SiLaravel, color: "#FF2D20", level: "Learning" },
      { name: "NestJS", Icon: SiNestjs, color: "#E0234E", level: "Learning" },
    ],
  },

  // DATABASE TECHNOLOGIES
  {
    title: "Database Technologies",
    description: "Storing, managing and organizing application data.",
    icon: Database,
    skills: [
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248", level: "Learning" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1", level: "Learning" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1", level: "Learning" },
      { name: "Firebase", Icon: SiFirebase, color: "#FFCA28", level: "Learning" },
      { name: "Redis", Icon: SiRedis, color: "#DC382D", level: "Learning" },
      { name: "SQLite", Icon: SiSqlite, color: "#003B57", level: "Learning" },
      { name: "Supabase", Icon: SiSupabase, color: "#3ECF8E", level: "Learning" },
    ],
  },

  // DEVELOPMENT TOOLS
  {
    title: "Development Tools",
    description: "Using professional tools for software development and collaboration.",
    icon: Wrench,
    skills: [
      { name: "Git", Icon: SiGit, color: "#F05032", level: "Learning" },
      { name: "GitHub", Icon: SiGithub, color: "#FFFFFF", level: "Learning" },
      { name: "VS Code", Icon: VscCode, color: "#007ACC", level: "Learning" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37", level: "Learning" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED", level: "Learning" },
      { name: "Figma", Icon: SiFigma, color: "#F24E1E", level: "Learning" },
    ],
  },

  // AI AND MACHINE LEARNING
  {
    title: "AI & Machine Learning",
    description: "Exploring artificial intelligence, data analysis and computer vision.",
    icon: Brain,
    skills: [
      { name: "Python", Icon: SiPython, color: "#3776AB", level: "Learning" },
      { name: "NumPy", Icon: SiNumpy, color: "#4DABCF", level: "Learning" },
      { name: "Pandas", Icon: SiPandas, color: "#E70488", level: "Learning" },
      { name: "Scikit-learn", Icon: SiScikitlearn, color: "#F7931E", level: "Learning" },
      { name: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00", level: "Learning" },
      { name: "PyTorch", Icon: SiPytorch, color: "#EE4C2C", level: "Learning" },
      { name: "OpenCV", Icon: SiOpencv, color: "#5C3EE8", level: "Learning" },
      { name: "YOLO", Icon: BrainCircuit, color: "#00A8E8", level: "Learning" },
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        {/* SECTION HEADING */}
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="skills-eyebrow">
            <Sparkles size={16} />
            MY TECHNICAL EXPERTISE
          </span>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <p>
            Technologies and tools I use while learning,
            building and exploring software development.
          </p>
        </motion.div>

        {/* SKILL GROUPS */}
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const GroupIcon = group.icon;

            return (
              <motion.article
                className="skill-group-card"
                key={group.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
              >
                <div className="skill-group-heading">
                  <div className="skill-group-icon">
                    <GroupIcon size={23} />
                  </div>

                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>

                <div className="skill-items">
                  {group.skills.map((skill, skillIndex) => {
                    const Icon = skill.Icon;

                    return (
                      <motion.div
                        className="skill-item"
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.45,
                          delay: index * 0.1 + skillIndex * 0.07,
                        }}
                        whileHover={{ y: -5, scale: 1.03 }}
                      >
                        <Icon
                          className="skill-brand-icon"
                          style={{ color: skill.color }}
                        />

                        <span className="skill-name">
                          {skill.name}
                        </span>

                        <span className="skill-level">
                          {skill.level}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          className="skills-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Sparkles size={22} />

          <h3>
            Always Learning. Always Building.
          </h3>

          <p>
            My goal is to continuously improve my skills
            and transform knowledge into real-world
            software solutions.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
