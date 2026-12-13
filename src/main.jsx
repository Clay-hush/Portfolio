import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import { NAV } from "./data/portfolio.js";
import Inicio from "./pages/Inicio.js";
import Sobre from "./pages/Sobre.jsx";
import Projetos from "./pages/Projetos.js";
import Habilidades from "./pages/Habilidades.js";
import Formacao from "./pages/Formacao.js";
import Curriculo from "./pages/Curriculo.jsx";
import Contato from "./pages/Contato.js";
import "./styles.css";

const legacySection = window.location.hash.slice(1);
if (NAV.some(([id]) => id === legacySection)) {
  const url = new URL(window.location.href);
  url.hash = `/${legacySection}`;
  window.history.replaceState(window.history.state, "", url);
}

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <HashRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/inicio" replace />} />
          <Route path="inicio" element={<Inicio />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="projetos" element={<Projetos />} />
          <Route path="stack" element={<Habilidades />} />
          <Route path="formacao" element={<Formacao />} />
          <Route path="curriculo" element={<Curriculo />} />
          <Route path="contato" element={<Contato />} />
          <Route path="*" element={<Navigate to="/inicio" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  </ThemeProvider>,
);
