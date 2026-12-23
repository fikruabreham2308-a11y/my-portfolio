
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaTelegramPlane,
} from "react-icons/fa";

function Contact() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const body = `
Hello Fikru,

You have received a new message from your portfolio website.

Name: ${name}
Email: ${email}

Message:
${message}

Sent from your portfolio website.
    `;

    const gmailUrl = new URL("https://mail.google.com/mail/");

    gmailUrl.searchParams.set("view", "cm");
    gmailUrl.searchParams.set("fs", "1");
    gmailUrl.searchParams.set(
      "to",
      "fikruabreham2308@gmail.com"
    );
    gmailUrl.searchParams.set("su", String(subject));
    gmailUrl.searchParams.set("body", body);

    window.open(gmailUrl.toString(), "_blank");
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        {/* CONTACT HEADING */}
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="contact-eyebrow">
            GET IN TOUCH
          </span>

          <h2>
            Let's Build Something <span>Great Together.</span>
          </h2>

          <p>
            Have a project idea, collaboration opportunity, or
            question? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="contact-content">

          {/* CONTACT INFORMATION */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Let's Connect</h3>

            <p>
              I'm always interested in discussing software
              development, technology, and innovative projects.
            </p>

            {/* EMAIL */}
            <a
              href="mailto:fikruabreham2308@gmail.com"
              className="contact-info-item"
            >
              <span className="contact-info-icon">
                <Mail size={21} />
              </span>

              <span>
                <small>Email Me</small>
                <strong>fikruabreham2308@gmail.com</strong>
              </span>

              <ArrowUpRight size={18} />
            </a>

            {/* LOCATION */}
            <div className="contact-info-item">
              <span className="contact-info-icon">
                <MapPin size={21} />
              </span>

              <span>
                <small>Location</small>
                <strong>Ethiopia</strong>
              </span>
            </div>

            {/* SOCIAL LINKS */}
            <div className="contact-socials">

              {/* GITHUB */}
              <a
                href="https://github.com/fikruabreham2308-a11y"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub size={20} />
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>

              {/* TELEGRAM */}
              <a
                href="https://t.me/fike2308"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title="Telegram"
              >
                <FaTelegramPlane size={20} />
              </a>

            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Send Me a Message</h3>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">
                  Your Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-subject">
                Subject
              </label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message..."
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <Send size={17} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
