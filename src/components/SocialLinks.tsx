
import { Mail } from "lucide-react";

function SocialLinks() {
  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/fikruabreham2308-a11y",
      icon: "github",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/",
      icon: "linkedin",
    },
    {
      name: "Email",
      href: "mailto:your-email@example.com",
      icon: "email",
    },
  ];

  return (
    <div className="social-links">
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.href}
          aria-label={social.name}
          title={social.name}
          target={social.name === "Email" ? undefined : "_blank"}
          rel="noopener noreferrer"
        >
          {social.icon === "github" && (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.1 2.22 2.2 1.7.1-.7.4-1.2.7-1.48-2.48-.28-5.1-1.24-5.1-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.43.1-2.98 0 0 .94-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.6 1.55.22 2.7.1 2.98.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.24-5.12 5.51.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
            </svg>
          )}

          {social.icon === "linkedin" && (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.45 2H3.55C2.7 2 2 2.67 2 3.5v17c0 .83.7 1.5 1.55 1.5h16.9c.85 0 1.55-.67 1.55-1.5v-17c0-.83-.7-1.5-1.55-1.5ZM8.1 18.7H5.15V9.2H8.1v9.5ZM6.62 7.9a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Zm12.1 10.8h-2.94v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.52V9.2h2.82v1.3h.04c.4-.74 1.36-1.52 2.8-1.52 2.98 0 3.54 1.96 3.54 4.5v5.22Z" />
            </svg>
          )}

          {social.icon === "email" && <Mail size={20} />}
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
