import React from "react";
import { Card } from "../components/Card.js";
import { Reveal, Tags, Sec } from "../components/Shared.js";
import { D, STACK } from "../data/portfolio.js";
const Stack = () =>
  React.createElement(
    Sec,
    {
      id: "stack",
      title: "Habilidades",
      sub: "Linguagens, ferramentas e práticas que aplico nos projetos e desenvolvo nos estudos.",
    },
    React.createElement(
      "div",
      { className: "grid skills-grid" },
      STACK.map((s, i) =>
        React.createElement(
          Card,
          { className: "card", key: s.title, delay: (i % 3) * 90 },
          React.createElement("div", { className: "ico" }, s.ico),
          React.createElement("h3", null, s.title),
          React.createElement("p", null, s.text),
          React.createElement(
            "div",
            { className: "tagrow" },
            React.createElement(Tags, { list: s.tags }),
          ),
        ),
      ),
    ),
    React.createElement(Reveal, { as: "h3", className: "sub3" }, "TECNOLOGIAS"),
    React.createElement(
      "div",
      { className: "grid techgrid" },
      D.techs.map((t, i) =>
        React.createElement(
          Card,
          { className: "card tcard", key: t.name, delay: i * 60 },
          React.createElement("span", {
            dangerouslySetInnerHTML: { __html: t.svg },
          }),
          React.createElement("h3", null, t.name),
        ),
      ),
    ),
  );

export default Stack;
