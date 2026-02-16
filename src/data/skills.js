import {
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiReact,
} from "react-icons/si";

export const skills = [
  // Backend
  {
    name: "Node.js",
    icon: SiNodedotjs,
    category: "Backend",
    color: "text-green-500",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    category: "Backend",
    color: "text-blue-500",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    category: "Backend",
    color: "text-yellow-400",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    category: "Backend",
    color: "text-blue-600",
  },
  {
    name: "Docker",
    icon: SiDocker,
    category: "Backend",
    color: "text-blue-400",
  },
  { name: "Git", icon: SiGit, category: "Backend", color: "text-orange-500" },

  // Frontend
  {
    name: "React",
    icon: SiReact,
    category: "Frontend",
    color: "text-cyan-400",
  },
  {
    name: "React Native",
    icon: SiReact,
    category: "Frontend",
    color: "text-cyan-400",
  },
];
