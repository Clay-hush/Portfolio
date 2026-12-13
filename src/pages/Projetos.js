import React, { useRef, useState } from "react";
import { Button } from "../components/Button.js";
import { Reveal, Tags, Sec } from "../components/Shared.js";
import { PROJ, CASE } from "../data/portfolio.js";
function ProjectScreenshot({ src, alt, caption, width, height }) {
  const h = React.createElement;
  const dialog = useRef(null);
  return h(
    "figure",
    { className: "project-preview" },
    h(
      "button",
      {
        type: "button",
        className: "capture-open",
        "aria-label": "Ampliar captura: " + caption,
        "aria-haspopup": "dialog",
        onClick: () => dialog.current.showModal(),
      },
      h("img", { src, alt, width, height, loading: "lazy" }),
      h("span", { className: "capture-hint", "aria-hidden": true }, "Ampliar"),
    ),
    h("figcaption", null, caption),
    h(
      "dialog",
      {
        ref: dialog,
        className: "capture-dialog",
        "aria-label": caption,
        onClick: (event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        },
        onKeyDown: (event) => event.stopPropagation(),
      },
      h(
        "form",
        { method: "dialog", className: "capture-toolbar" },
        h(
          Button,
          { className: "btn", type: "submit", autoFocus: true },
          "Fechar",
        ),
      ),
      h("img", { src, alt, width, height, loading: "lazy" }),
    ),
  );
}
function Case({ p }) {
  return React.createElement(
    Reveal,
    { className: "proj case" },
    React.createElement(
      "div",
      null,
      React.createElement("span", { className: "tag" }, "Estudo de caso"),
      React.createElement(
        "h3",
        { className: "pt project-title" },
        React.createElement("img", { src: p.src, alt: "" }),
        p.title,
      ),
      React.createElement("p", { className: "pd" }, p.desc),
      React.createElement("div", { className: "label" }, "TECNOLOGIAS"),
      React.createElement(Tags, { list: CASE.stack }),
      React.createElement("div", { className: "label" }, "FUNCIONALIDADES"),
      React.createElement(
        "ul",
        { className: "f" },
        CASE.features.map((d) => React.createElement("li", { key: d }, d)),
      ),
      React.createElement(
        "div",
        { className: "btns m" },
        React.createElement(
          Button,
          {
            className: "btn p",
            href: p.link,
            target: "_blank",
            rel: "noopener",
          },
          "Ver online",
        ),
      ),
    ),
    React.createElement(
      "div",
      null,
      React.createElement(ProjectScreenshot, {
        src: p.screenshot,
        alt: "Gráfico semanal do StudyFlow com barras de tempo por dia e total de 5 horas e 5 minutos.",
        caption: "Tempo de estudo por dia, com dados de exemplo",
        width: 1280,
        height: 650,
      }),
    ),
  );
}
function PCard({ p }) {
  return React.createElement(
    Reveal,
    { className: "proj pcard-row" },
    React.createElement(
      "div",
      null,
      React.createElement(
        "h3",
        {
          className:
            p.screenshot || p.wideTitleLogo ? "pt project-title" : "pt",
        },
        p.wideTitleLogo
          ? React.createElement(
              "span",
              { className: "project-title-logo-wide" },
              React.createElement("img", { src: p.src, alt: "" }),
            )
          : p.screenshot && React.createElement("img", { src: p.src, alt: "" }),
        p.title,
      ),
      React.createElement("p", { className: "pd" }, p.desc),
      p.bullets?.length
        ? React.createElement(
            React.Fragment,
            null,
            React.createElement(
              "div",
              { className: "label" },
              "FUNCIONALIDADES",
            ),
            React.createElement(
              "ul",
              { className: "f" },
              p.bullets.map((b) => React.createElement("li", { key: b }, b)),
            ),
          )
        : null,
      p.tags?.length
        ? React.createElement(
            React.Fragment,
            null,
            React.createElement("div", { className: "label" }, "TECNOLOGIAS"),
            React.createElement(Tags, { list: p.tags }),
          )
        : null,
      p.link
        ? React.createElement(
            "div",
            { className: "btns m" },
            React.createElement(
              Button,
              {
                className: "btn p",
                href: p.link,
                target: "_blank",
                rel: "noopener",
              },
              "Ver online",
            ),
          )
        : null,
    ),
    p.screenshot
      ? React.createElement(ProjectScreenshot, {
          src: p.screenshot,
          alt: "Biblioteca do OrganizeAqui com seis documentos fictícios, categorias, etiquetas e favoritos.",
          caption: "Biblioteca do OrganizeAqui com documentos fictícios",
          width: 1280,
          height: 980,
        })
      : p.src
        ? React.createElement(
            "figure",
            { className: p.cls, style: p.style },
            React.createElement("img", { src: p.src, alt: p.alt }),
          )
        : React.createElement(
            "figure",
            { className: "capa soon" },
            React.createElement(
              "div",
              { className: "brandpanel" },
              React.createElement("b", null, p.title),
              React.createElement("span", null, p.sub),
            ),
          ),
  );
}
export default function Projects() {
  const h = React.createElement;
  const [{ index, step }, setSelection] = useState({ index: 0, step: 1 });
  const project = PROJ[index];
  const move = (direction) =>
    setSelection((state) => ({
      index: (state.index + direction + PROJ.length) % PROJ.length,
      step: direction,
    }));
  const select = (next) =>
    setSelection((state) =>
      next === state.index
        ? state
        : {
            index: next,
            step: next > state.index ? 1 : -1,
          },
    );
  const keys = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  };
  return h(
    Sec,
    { id: "projetos", title: "Projetos" },
    h(
      "div",
      {
        className: "project-reel",
        role: "group",
        "aria-label": "Roleta de projetos",
        onKeyDown: keys,
      },
      h(
        "div",
        { className: "reel-controls" },
        h(
          "button",
          {
            type: "button",
            className: "reel-arrow",
            "aria-label": "Projeto anterior",
            onClick: () => move(-1),
          },
          "‹",
        ),
        h(
          "div",
          {
            className: "reel-picks",
            role: "group",
            "aria-label": "Escolher projeto",
          },
          PROJ.map((item, i) =>
            h(
              "button",
              {
                key: item.title,
                type: "button",
                "aria-pressed": i === index,
                onClick: () => select(i),
              },
              item.title,
            ),
          ),
        ),
        h(
          "button",
          {
            type: "button",
            className: "reel-arrow",
            "aria-label": "Próximo projeto",
            onClick: () => move(1),
          },
          "›",
        ),
      ),
      h(
        "div",
        { className: "reel-stage" },
        h(
          "div",
          {
            key: project.title,
            className: "reel-slide",
            style: {
              "--reel-offset": step * 72 + "px",
              "--reel-angle": step * 24 + "deg",
            },
          },
          h(project.featured ? Case : PCard, { p: project }),
        ),
      ),
      h(
        "div",
        { className: "reel-status", role: "status" },
        index + 1 + " de " + PROJ.length + " — " + project.title,
      ),
    ),
  );
}
