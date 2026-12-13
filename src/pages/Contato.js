import React from "react";
import { Card } from "../components/Card.js";
import { Sec } from "../components/Shared.js";
import { SITE } from "../data/portfolio.js";
const Contact = () => {
  const h = React.createElement;
  const contacts = [
    ["GitHub", SITE.gh, "Repositórios e projetos"],
    ["LinkedIn", SITE.li, "Perfil profissional"],
    ["E-mail", "mailto:" + SITE.mail, SITE.mail],
    ["Localização", null, "São Luís / MA"],
  ];
  return h(
    Sec,
    { id: "contato", title: "Vamos conversar?" },
    h(
      "div",
      { className: "contact-grid" },
      h(
        "div",
        null,
        contacts.map(([name, url, detail], i) =>
          h(
            Card,
            {
              as: url ? "a" : "div",
              className: "card ct",
              key: name,
              href: url || undefined,
              delay: i * 90,
              ...(url?.startsWith("http")
                ? { target: "_blank", rel: "noopener" }
                : {}),
            },
            h("div", { className: "ico" }, "> " + name.toLowerCase()),
            h("div", { className: "v" }, url ? name : detail),
            url && h("p", null, detail),
            url && h("span", { className: "link" }, "Abrir ↗"),
          ),
        ),
      ),
    ),
  );
};

export default Contact;
