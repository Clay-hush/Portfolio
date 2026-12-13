import React from "react";

export function Button({ as, href, className = "btn", ...props }) {
  const Tag = as ?? (href ? "a" : "button");
  return React.createElement(Tag, {
    ...(Tag === "button" ? { type: "button" } : {}),
    href,
    className: `${className} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sky)]`,
    ...props,
  });
}
