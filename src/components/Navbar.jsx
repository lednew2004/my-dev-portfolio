export default function Navbar() {
  return (
    <nav className="fixed w-full bg-slate-900/80 backdrop-blur-md shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-white">WendelKauã.dev</h1>

        <div className="space-x-6 hidden md:flex">
          <a
            href="#about"
            className="text-gray-300 hover:text-white transition"
          >
            Sobre
          </a>
          <a
            href="#skills"
            className="text-gray-300 hover:text-white transition"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="text-gray-300 hover:text-white transition"
          >
            Projetos
          </a>
          <a
            href="#contact"
            className="text-gray-300 hover:text-white transition"
          >
            Contato
          </a>
        </div>
      </div>
    </nav>
  );
}
