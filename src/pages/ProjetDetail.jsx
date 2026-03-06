import React from "react";
import { useParams, Link } from "react-router-dom";
import { useProjects } from "../context/ProjectsContext.jsx";

const ProjetDetail = () => {
  const { id } = useParams();
  const { projects } = useProjects();

  const projet = projects.find(
    (p) =>
      String(p.id) === String(id) ||
      String(p.slug || "").toLowerCase() === String(id).toLowerCase()
  );

  if (!projet) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center opacity-70">Project not found.</div>
        <div className="text-center mt-4">
          <Link to="/projects" className="btn btn-outline">
            ← Back
          </Link>
        </div>
      </div>
    );
  }

  const {
    titre,
    description,
    image,
    technologies,
    categorie,
    liens = {},
    demo,
    code,
    lienDemo,
    lienCode,
  } = projet;

  const demoUrl = demo || liens.demo || lienDemo;
  const codeUrl = code || liens.code || lienCode;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <div className="bg-base-100 shadow rounded-2xl overflow-hidden">
          {image && (
            <img
              src={image}
              alt={titre}
              className="w-full h-72 sm:h-96 object-cover"
            />
          )}

          <div className="p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-semibold mb-2">
              {titre}
            </h1>
            {categorie && <div className="text-sm opacity-70 mb-4">{categorie}</div>}

            {description && <p className="mb-6 leading-relaxed">{description}</p>}

            {technologies && (
              <div className="flex flex-wrap gap-2 mb-6">
                {(Array.isArray(technologies)
                  ? technologies
                  : String(technologies).split(",")
                ).map((t, i) => (
                  <span key={i} className="badge badge-outline">
                    {t.trim()}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Live Demo
                </a>
              )}
              {codeUrl && (
                <a href={codeUrl} target="_blank" rel="noreferrer" className="btn">
                  Source Code
                </a>
              )}
              <Link to="/projects" className="btn btn-outline">
                ← Back
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjetDetail;