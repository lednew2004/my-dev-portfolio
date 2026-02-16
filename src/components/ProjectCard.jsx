import { Link } from "react-router-dom";

export default function ProjectCard({
  title,
  description,
  tech,
  link,
  images,
}) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Miniatura */}
      {images && images[0] && (
        <img
          src={images[0].src}
          alt={title}
          className="rounded-xl mb-4 w-full h-40 object-cover shadow-md"
        />
      )}

      {/* Header */}
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>

      {/* Description */}
      <p className="text-gray-400 mb-4 line-clamp-3">{description}</p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t, i) => (
          <span
            key={i}
            className="bg-slate-700/60 border border-slate-600 text-gray-300 text-xs px-3 py-1 rounded-full"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Botões */}
      <div className="mt-auto flex gap-3">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition"
        >
          GitHub
        </a>

        <Link
          to={`/projects/${title.replace(/\s+/g, "-").toLowerCase()}`}
          className="flex-1 text-center px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium transition"
        >
          Ver Detalhes
        </Link>
      </div>
    </div>
  );
}
