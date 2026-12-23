
import { motion } from "framer-motion";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiFirebase,
} from "react-icons/si";

const technologies = [
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "Python", Icon: SiPython, color: "#3776AB" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#68A063" },
  { name: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
];

const particles = Array.from({ length: 35 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: (index % 8) * 0.4,
  duration: 8 + (index % 8) * 2,
}));

function AnimatedBackground() {
  return (
    <div className="animated-background" aria-hidden="true">
      <div className="background-gradient" />
      <div className="glow-orb orb-one" />
      <div className="glow-orb orb-two" />
      <div className="glow-orb orb-three" />
      <div className="background-grid" />

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="particle"
          style={{ left: particle.left, top: particle.top }}
          animate={{
            y: [0, -35, 0],
            opacity: [0.15, 0.8, 0.15],
            scale: [0.7, 1.3, 0.7],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="tech-floating-elements">
        {technologies.map((technology, index) => {
          const Icon = technology.Icon;

          return (
            <motion.div
              key={technology.name}
              className={`tech-tag tech-tag-${index + 1}`}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 3, -3, 0],
              }}
              transition={{
                duration: 5 + index,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Icon
                className="tech-brand-icon"
                style={{ color: technology.color }}
              />
              <span>{technology.name}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default AnimatedBackground;
