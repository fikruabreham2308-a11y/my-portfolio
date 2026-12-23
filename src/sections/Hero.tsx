
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Code2,
  Sparkles,
} from "lucide-react";

import SocialLinks from "../components/SocialLinks";

const headlineWords = ["Building", "Digital", "Experiences"];

const headlineContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.35,
    },
  },
};

const headlineWord = {
  hidden: {
    opacity: 0,
    y: 45,
    filter: "blur(12px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: "easeOut" as const,
    },
  },
};

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        {/* HERO TEXT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="availability">
            <span className="availability-dot" />
            Available for Opportunities
          </div>

          <p className="hero-eyebrow">
            HELLO, I'M FIKRU ABREHAM
          </p>

          {/* ANIMATED PROFESSIONAL HEADLINE */}
          <motion.h1
            variants={headlineContainer}
            initial="hidden"
            animate="visible"
          >
            {headlineWords.map((word) => (
              <motion.span
                key={word}
                className="headline-word"
                variants={headlineWord}
              >
                {word}{" "}
              </motion.span>
            ))}

            <br />

            <motion.span
              className="headline-gold"
              initial={{
                opacity: 0,
                y: 35,
                scale: 0.92,
                filter: "blur(10px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                delay: 1.15,
                duration: 1,
                ease: "easeOut",
              }}
            >
              That Inspire & Connect.
            </motion.span>
          </motion.h1>

          {/* DEVELOPER ROLE */}
          <div className="hero-role">
            <Code2 size={19} />

            <span>
              Software Engineering Student
            </span>

            <span className="role-divider">|</span>

            <span>Full-Stack Developer</span>
          </div>

          {/* DESCRIPTION */}
          <p className="hero-description">
            I am a passionate software engineering student
            focused on building modern, responsive and
            user-friendly web applications. I enjoy turning
            creative ideas into practical digital solutions
            through clean code and continuous learning.
          </p>

          {/* ACTION BUTTONS */}
          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work
              <ArrowRight size={19} />
            </a>

            <a
            href="/cv/fikru-cv.pdf"
          className="secondary-button"
           download="Fikru_Abreham_CV.pdf"
             >
             Download CV
            <Download size={18} />
           </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="hero-social-area">
            <span>CONNECT WITH ME</span>
            <SocialLinks />
          </div>
        </motion.div>

        {/* PROFILE VISUAL */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="profile-glow" />

          <div className="profile-card">
            <div className="profile-card-top">
              <span className="profile-card-label">
                <Sparkles size={15} />
                DEVELOPER PROFILE
              </span>

              <span className="profile-status">
                <span />
                ONLINE
              </span>
            </div>

            {/* PROFESSIONAL PROFILE PHOTO */}
            <div className="profile-image-wrapper">
              <img
                src="/images/fikru-profile2.webp"
                alt="Fikru Abreham - Software Engineer"
                className="profile-image"
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </div>

            <div className="profile-info">
              <h2>Fikru Abreham</h2>

              <p>Software Engineering Student</p>

              <div className="profile-divider" />

              <div className="profile-skills">
                <span>Frontend</span>
                <span>Backend</span>
                <span>AI Enthusiast</span>
              </div>
            </div>
          </div>

          {/* FLOATING CLEAN CODE CARD */}
          <motion.div
            className="floating-code-card"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="code-icon">
              <Code2 size={22} />
            </span>

            <div>
              <strong>Clean Code</strong>
              <small>Building with purpose</small>
            </div>
          </motion.div>

          {/* FLOATING LEARNING CARD */}
          <motion.div
            className="floating-experience-card"
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Sparkles size={18} />
            <span>Always Learning</span>
          </motion.div>
        </motion.div>
      </div>

      {/* SCROLL INDICATOR */}
      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={17} />
      </a>
    </section>
  );
}

export default Hero;
