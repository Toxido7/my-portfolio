import React from "react";
import { Link } from "react-router-dom";

const ProjectCard = ({ projet }) => {
  const { id, titre, description, image, technologies, categorie } = projet || {};

  const techsText = Array.isArray(technologies)
    ? technologies.join(" • ")
    : technologies || "";

  return (
    <div className="card bg-base-100 shadow">
      {/* ✅ Go to ENGLISH route */}
      <Link to={`/project/${id}`} className="block focus:outline-none focus:ring">
        {image ? (
          <img
            src={image}
            alt={titre || "Project image"}
            className="w-full h-48 object-cover"
          />
        ) : (
          <div className="w-full h-48 bg-base-200 flex items-center justify-center text-sm opacity-70">
            No image
          </div>
        )}

        <div className="p-4">
          <h3 className="font-semibold text-lg mb-1">{titre}</h3>
          {categorie && <div className="text-xs opacity-70 mb-2">{categorie}</div>}
          <p className="text-sm mb-3 line-clamp-3">{description}</p>
          {techsText && <div className="text-xs opacity-70">{techsText}</div>}
        </div>
      </Link>

      <div className="p-4 pt-0">
        {/* ✅ Go to ENGLISH route */}
        <Link to={`/project/${id}`} className="btn btn-primary btn-sm">
          Details
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;