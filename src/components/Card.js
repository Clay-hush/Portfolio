import React from "react";
import { Reveal } from "./Shared.js";

export function Card({ className = "card", ...props }) {
  return React.createElement(Reveal, {
    className: `${className} box-border min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sky)]`,
    ...props,
  });
}
