import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa"; // ou outros ícones que quiser

export default function SocialLinks() {
  const links = [
    {
      icon: <FaGithub size={24} />,
      url: "https://github.com/lednew2004",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin size={24} />,
      url: "https://www.linkedin.com/in/wendelkauan/",
      label: "LinkedIn",
    },
    {
      icon: <FaTwitter size={24} />,
      url: "https://twitter.com/seu_twitter",
      label: "Twitter",
    },
  ];

  return (
    <div className="flex gap-4 mt-6">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-blue-500 transition-colors"
          aria-label={link.label}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}
