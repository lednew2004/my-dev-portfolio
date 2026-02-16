import { skills } from "../data/skills";
import SkillCard from "../components/SkillCard";

export default function About() {
  const backendSkills = skills.filter((skill) => skill.category === "Backend");
  const frontendSkills = skills.filter(
    (skill) => skill.category === "Frontend",
  );

  return (
    <section id="skills" className="py-28 bg-slate-900 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
          Stack & Habilidades
        </h2>

        {/* Backend */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold text-blue-400 mb-6">Backend</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {backendSkills.map((skill, index) => (
              <SkillCard key={index} {...skill} />
            ))}
          </div>
        </div>

        {/* Frontend */}
        <div>
          <h3 className="text-xl font-semibold text-green-400 mb-6">
            Frontend
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {frontendSkills.map((skill, index) => (
              <SkillCard key={index} {...skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
