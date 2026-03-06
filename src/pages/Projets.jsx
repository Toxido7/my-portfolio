import React from "react";

const projects = [
  {
    title: "Restaurant Booking Website",
    description:
      "A modern restaurant reservation website with a responsive UI, menu section, and booking form. Built to provide a smooth and fast user experience for restaurant customers.",
    tech: ["React", "Tailwind CSS", "EmailJS", "Vite"],
    live: "https://restaurant-booking-swart.vercel.app/",
    github: "https://github.com/Toxido7/restaurant-booking",
  },
  {
    title: "Equipment Booking Platform",
    description:
      "An award-winning booking platform developed as a team project for managing company equipment reservations with a structured workflow and modern interface.",
    tech: ["React", "Node.js", "Django", "Tailwind CSS"],
    live: "#",
    github: "https://github.com/Toxido7",
  },
];

const Projects = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
          Projects
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          A selection of projects I built to solve real-world problems and
          improve user experience through modern web development.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-2xl border border-slate-200/60 bg-white/80 p-6 shadow backdrop-blur transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900/70"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {project.title}
                </h2>
                <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-slate-200 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-indigo-600 px-4 py-2.5 text-white transition hover:bg-indigo-700"
                >
                  Live Demo
                </a>
              )}

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                View Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;