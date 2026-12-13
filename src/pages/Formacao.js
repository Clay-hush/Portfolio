import React, { useState } from "react";
import { Button } from "../components/Button.js";
import { Card } from "../components/Card.js";
import { Reveal, Tags, Sec } from "../components/Shared.js";
import { D, SITE, STUDY } from "../data/portfolio.js";
import { useCertificacoes } from "../hooks/useCertificacoes.js";
export default function Education() {
  const [all, setAll] = useState(false);
  const { data, status } = useCertificacoes();
  const certs = all ? data : data.slice(0, 6);
  const o = D.outros;
  return React.createElement(
    Sec,
    {
      id: "formacao",
      title: "Forma\xE7\xE3o & evolu\xE7\xE3o",
      sub: "Certificações e o que estou estudando agora.",
    },
    React.createElement(
      "div",
      { className: "grid g3" },
      React.createElement(
        Card,
        { className: "card", delay: 100 },
        React.createElement(
          "span",
          { className: "tag" },
          "Em estudo cont\xEDnuo",
        ),
        React.createElement("h3", null, "Temas que estou estudando"),
        React.createElement(
          "div",
          { className: "tagrow" },
          React.createElement(Tags, { list: STUDY }),
        ),
      ),
      React.createElement(
        Card,
        { className: "card bl", delay: 200 },
        React.createElement("span", { className: "tag" }, o.tag),
        React.createElement("h3", null, o.title),
        React.createElement("p", null, o.text),
      ),
    ),
    React.createElement(
      Reveal,
      { as: "h3", className: "sub3" },
      "Licen\xE7as e certifica\xE7\xF5es",
    ),
    status === "loading" &&
      React.createElement("p", { role: "status" }, "Carregando certificações…"),
    status === "error" &&
      React.createElement(
        "p",
        { role: "alert" },
        "Não foi possível carregar as certificações.",
      ),
    React.createElement(
      "div",
      { className: "grid g3" },
      certs.map((c, i) =>
        React.createElement(
          Card,
          { className: "card cert", key: c.title, delay: (i % 3) * 80 },
          React.createElement("span", { className: "tag" }, c.tag),
          React.createElement("h3", null, c.title),
          React.createElement("p", null, c.org),
          c.date && React.createElement("p", { className: "date" }, c.date),
          c.extra && React.createElement("p", { className: "extra" }, c.extra),
        ),
      ),
    ),
    React.createElement(
      "div",
      { className: "btns m" },
      data.length > 6 &&
        React.createElement(
          Button,
          { className: "btn", onClick: () => setAll(!all) },
          all ? "Mostrar menos" : `Ver todas (${data.length})`,
        ),
      React.createElement(
        Button,
        { className: "btn", href: SITE.li, target: "_blank", rel: "noopener" },
        "Credenciais no LinkedIn \u2197",
      ),
    ),
  );
}
