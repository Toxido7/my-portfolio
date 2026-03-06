import React from "react";
import { Link } from "react-router-dom";
import profile from "../assets/profile.png";

const Accueil = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      <div className="rounded-2xl border border-slate-200/60 bg-white/80 p-8 shadow backdrop-blur md:p-10 dark:border-slate-700 dark:bg-slate-900/70">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
          <img
            src={profile}
            alt="Ahmed Oueslati"
            className="h-24 w-24 rounded-2xl object-cover shadow"
          />

          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
              Ahmed Oueslati
            </h1>

            <h2 className="mt-2 text-lg font-semibold text-indigo-600 dark:text-indigo-400">
              Front-End Developer (React)
            </h2>

            <p className="mt-4 max-w-xl leading-relaxed text-slate-700 dark:text-slate-300">
              I build clean, responsive, and modern web applications using{" "}
              <strong>React</strong>, <strong>JavaScript</strong>, and{" "}
              <strong>Tailwind CSS</strong>. Passionate about crafting intuitive
              user interfaces and smooth user experiences.
            </p>

            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Currently open to internship and junior front-end opportunities.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-3 text-sm md:justify-start">
              <a
                href="mailto:aoueslati463@gmail.com"
                className="text-indigo-600 hover:text-indigo-700 hover:underline dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                aoueslati463@gmail.com
              </a>

              <span className="text-slate-400 dark:text-slate-500">•</span>

              <a
                href="https://github.com/Toxido7"
                target="_blank"
                rel="noreferrer"
                className="text-slate-700 hover:underline dark:text-slate-300"
              >
                GitHub ↗
              </a>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link
                to="/projects"
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-white transition hover:bg-indigo-700"
              >
                View Projects
              </Link>

              <Link
                to="/contact"
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Contact Me
              </Link>

              <a
                href="#"
                className="rounded-xl border border-slate-300 px-5 py-2.5 text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Download CV
              </a>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm md:justify-start">
              {[
                "React",
                "JavaScript",
                "Tailwind CSS",
                "HTML/CSS",
                "Angular",
                "VB.NET",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-slate-200 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accueil;