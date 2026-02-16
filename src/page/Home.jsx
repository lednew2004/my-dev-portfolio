import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SkillCard from "../components/SkillCard";
import ProjectCard from "../components/ProjectCard";
import { skills } from "../data/skills";
import { projects } from "../data/projects";

export default function Home() {
  return (
    <div className="bg-slate-900 text-white">
      <Navbar />
      <Hero />

      {/* Sobre */}
      <section id="about" className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-6">Sobre mim</h2>
        <p className="text-gray-400 max-w-3xl">
          Sou desenvolvedor Fullstack com foco em backend, especializado na
          criação de APIs robustas com Node.js, TypeScript e PostgreSQL.
          Experiência com Docker, deploy de aplicações e boas práticas de
          arquitetura.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={index} {...skill} />
          ))}
        </div>
      </section>

      {/* Projetos */}
      <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10">Projetos</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </section>

      {/* Contato */}
      <section id="contact" className="py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Contato</h2>
        <p className="text-gray-400">Email: Wendellkauan870@email.com</p>
      </section>
    </div>
  );
}
