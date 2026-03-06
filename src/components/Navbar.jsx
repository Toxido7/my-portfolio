import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
const NavItem = ({ to, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-3 py-2 rounded-xl text-sm ${
        isActive
          ? "bg-slate-100 text-slate-900 dark:bg-slate-800/70 dark:text-slate-100"
          : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
      }`
    }
  >
    {label}
  </NavLink>
);

const Navbar = () => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <header className="border-b border-slate-200 bg-white/85 backdrop-blur sticky top-0 z-40 dark:bg-slate-900/70 dark:border-slate-700">
      <div className="container-max h-16 flex items-center gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-brand-600 text-white grid place-items-center shadow">
            <span className="text-xs font-semibold">MP</span>
          </div>
          <Link
            to="/home"
            className="font-semibold text-slate-800 dark:text-slate-100"
          >
            MyPortfolio
          </Link>
        </div>

        {/* Nav */}
        <div className="ml-auto flex items-center gap-2">
          <nav className="flex items-center gap-1">
            <NavItem to="/home" label="Home" />
            <NavItem to="/projects" label="Projects" />
            <NavItem to="/contact" label="Contact" />

            {/* Optional: keep dashboard only if you really want it */}
            {/* <NavItem to="/dashboard" label="Dashboard" /> */}

            {/* Optional: external links */}
            <a
              href="https://github.com/Toxido7"
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 rounded-xl text-sm text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              GitHub ↗
            </a>

            {/* Optional: CV button (add your real PDF link later) */}
            {/* <a href="/Ahmed-Oueslati-CV.pdf" className="ml-2 btn-primary">Download CV</a> */}
          </nav>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 grid place-items-center rounded-full text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 dark:text-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
            title="Toggle theme"
          >
            {darkMode  ? "🌙" : "🌞"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;