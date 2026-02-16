import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projects.find(
    (p) => p.title.replace(/\s+/g, "-").toLowerCase() === projectId,
  );

  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!project)
    return (
      <p className="text-center mt-20 text-white text-xl">
        Projeto não encontrado
      </p>
    );

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () =>
    setLightboxIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1,
    );
  const nextImage = () =>
    setLightboxIndex((prev) =>
      prev === project.images.length - 1 ? 0 : prev + 1,
    );

  return (
    <div className="bg-slate-900 text-white min-h-screen px-6 py-12 max-w-6xl mx-auto">
      {/* Voltar */}
      <Link
        to="/"
        className="text-blue-500 hover:underline mb-4 font-medium block mt-20"
      >
        ← Voltar para projetos
      </Link>

      {/* Seção principal */}
      <div className="flex flex-col md:flex-row gap-10 md:gap-16">
        {/* Texto */}
        <div className="flex-1">
          <h1 className="text-5xl font-bold mb-6">{project.title}</h1>

          <p className="text-gray-200 text-lg mb-6 leading-relaxed border-l-4 border-blue-500 pl-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            {project.tech.map((t, i) => (
              <span
                key={i}
                className="bg-blue-600/20 text-blue-400 text-xs px-3 py-1 rounded-full font-medium"
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition"
          >
            Ver no GitHub
          </a>
        </div>

        {/* Galeria */}
        <div className="flex-1 grid gap-6">
          {project.images.map((img, i) => (
            <div key={i} className="cursor-pointer">
              <img
                src={img.src}
                alt={img.caption}
                className="rounded-lg shadow-lg hover:scale-105 transition-transform w-full object-cover max-h-64 md:max-h-52"
                onClick={() => openLightbox(i)}
              />
              <p className="text-gray-400 mt-2 text-sm">{img.caption}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <button
            className="absolute top-6 right-6 text-white text-4xl font-bold"
            onClick={closeLightbox}
          >
            &times;
          </button>

          <button
            className="absolute left-4 text-white text-4xl font-bold"
            onClick={prevImage}
          >
            ‹
          </button>

          <div className="max-w-4xl max-h-[80vh] flex flex-col items-center">
            <img
              src={project.images[lightboxIndex].src}
              alt={project.images[lightboxIndex].caption}
              className="rounded-lg max-h-[80vh] object-contain"
            />
            <p className="text-gray-300 mt-4 text-center">
              {project.images[lightboxIndex].caption}
            </p>
          </div>

          <button
            className="absolute right-4 text-white text-4xl font-bold"
            onClick={nextImage}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
