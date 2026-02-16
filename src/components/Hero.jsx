import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center text-center bg-linear-to-b from-slate-950 via-slate-900 to-slate-800 px-6">
      <div className="max-w-4xl">
        {/* Badge */}
        <span className="inline-block mb-6 text-sm bg-blue-600/20 text-blue-400 px-4 py-1 rounded-full border border-blue-500/20">
          Backend Focused Developer
        </span>

        {/* Nome */}
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Wendel Kauã <br />
          <span className="text-blue-500">Alves da Silva</span>
        </h1>

        {/* Subtítulo */}
        <p className="text-gray-300 text-lg md:text-xl mb-4">
          Fullstack Developer
        </p>

        {/* Descrição */}
        <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-6">
          Especializado na criação de APIs REST robustas utilizando Node.js e
          TypeScript, com foco em arquitetura limpa, princípios SOLID e banco de
          dados relacional PostgreSQL. Experiência com Docker, versionamento com
          Git e deploy de aplicações.
        </p>

        {/* Social Links */}
        <SocialLinks />

        {/* Botões */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-all duration-300 hover:-translate-y-1"
          >
            Ver Projetos
          </a>

          <a
            href="https://github.com/lednew2004"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-slate-600 hover:border-blue-500 text-gray-300 hover:text-white rounded-xl transition-all duration-300 hover:-translate-y-1"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
