import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Connexion from "./pages/Connexion.jsx";
import Accueil from "./pages/Accueil.jsx";
import Projets from "./pages/Projets.jsx";
import ProjetDetail from "./pages/ProjetDetail.jsx";
import Contact from "./pages/Contact.jsx";
import Dashboard from "./pages/Dashboard.jsx";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* ✅ Default route */}
          <Route path="/" element={<Navigate to="/home" replace />} />

          {/* ✅ English routes (public) */}
          <Route path="/home" element={<Accueil />} />
          <Route path="/projects" element={<Projets />} />
          <Route path="/project/:id" element={<ProjetDetail />} />
          <Route path="/contact" element={<Contact />} />

          {/* ✅ Optional demo routes */}
          <Route path="/login" element={<Connexion />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* ✅ Backward compatibility: French routes redirect to English */}
          <Route path="/accueil" element={<Navigate to="/home" replace />} />
          <Route path="/projets" element={<Navigate to="/projects" replace />} />
          <Route path="/projet/:id" element={<Navigate to="/project/:id" replace />} />
          <Route path="/connexion" element={<Navigate to="/login" replace />} />

          {/* ✅ 404 */}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;