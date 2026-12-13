import React from "react";
import { NavLink } from "react-router-dom";
import { Button } from "./Button.js";
import { useTheme } from "../hooks/useTheme.js";
import { NAV } from "../data/portfolio.js";

export function FolderIcon() {
  return <span className="folder-icon" aria-hidden="true" />;
}

export function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header className="file-window">
      <div className="wrap">
        <div className="file-topbar">
          <FolderIcon /> Arquivos
          <Button className="btn theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "Tema claro" : "Tema escuro"}
          </Button>
        </div>
        <nav aria-label="Pastas do portfólio">
          <ul>
            {NAV.map(([id, title]) => (
              <li key={id}>
                <NavLink className="file-tab" to={`/${id}`}>
                  <FolderIcon />
                  {title}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
