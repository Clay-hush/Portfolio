import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button.js";
import { reduced, raf2 } from "../components/Shared.js";
import { D, SITE } from "../data/portfolio.js";
const NAME = ["Clayverth", "Escorcio"];
function Name({ on }) {
  const [hover, setHover] = useState(null),
    [sweep, setSweep] = useState(null),
    [settled, setSettled] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSettled(true), 1600);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (reduced) return;
    const total = NAME[0].length + NAME[1].length;
    let iv, step;
    const run = () => {
      let i = -2;
      clearInterval(step);
      step = setInterval(() => {
        setSweep(i);
        i++;
        if (i > total + 2) {
          clearInterval(step);
          setSweep(null);
        }
      }, 70);
    };
    const first = setTimeout(() => {
      run();
      iv = setInterval(run, 7e3);
    }, 2800);
    return () => {
      clearTimeout(first);
      clearInterval(iv);
      clearInterval(step);
    };
  }, []);
  const center = hover != null ? hover : sweep;
  let idx = 0;
  const letters = (word, grad) =>
    word.split("").map((ch, k) => {
      const i = idx++;
      const l =
        reduced || center == null
          ? 0
          : Math.max(0, 1 - Math.abs(i - center) / 3);
      const style = {
        opacity: on ? 1 : 0,
        transform: on
          ? `translateY(${-14 * l}px) scale(${1 + 0.12 * l})`
          : "translateY(26px)",
        transformOrigin: "50% 80%",
        transitionDelay: (reduced || settled ? 0 : i * 45) + "ms",
      };
      if (grad)
        style.backgroundPosition = (k / (word.length - 1)) * 100 + "% 0";
      return React.createElement(
        "i",
        {
          key: i,
          className: "ltr" + (grad ? " grad" : ""),
          style,
          "aria-hidden": "true",
          onPointerEnter: () => {
            if (!reduced) setHover(i);
          },
        },
        ch,
      );
    });
  return React.createElement(
    "h1",
    {
      className: "name",
      "aria-label": NAME.join(" "),
      onPointerLeave: () => setHover(null),
    },
    React.createElement("b", { className: "word" }, letters(NAME[0], false)),
    " ",
    React.createElement("b", { className: "word" }, letters(NAME[1], true)),
  );
}
function Photo({ src, alt }) {
  const [on, setOn] = useState(false);
  const tilt = useRef(null);
  useEffect(() => raf2(() => setOn(true)), []);
  const move = (e) => {
    if (reduced || !tilt.current) return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5,
      y = (e.clientY - b.top) / b.height - 0.5;
    tilt.current.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.03)`;
  };
  const leave = () => {
    if (tilt.current) tilt.current.style.transform = "";
  };
  return React.createElement(
    "div",
    { id: "photo-react" },
    React.createElement(
      "div",
      {
        className: "photo-wrap rv" + (on ? " on" : ""),
        style: { transitionDelay: reduced ? "0ms" : "300ms" },
        onPointerMove: move,
        onPointerLeave: leave,
        onPointerCancel: leave,
      },
      React.createElement(
        "div",
        { className: "photo-float" },
        React.createElement("div", {
          className: "photo-glow",
          "aria-hidden": "true",
        }),
        React.createElement(
          "div",
          { className: "photo-tilt", ref: tilt },
          React.createElement("img", { className: "me", src, alt }),
        ),
      ),
    ),
  );
}
function HeroTechnology({ active }) {
  const [{ index, length, erasing }, setTyping] = useState({
    index: 0,
    length: 0,
    erasing: false,
  });
  const technology = D.techs[index].name;
  useEffect(() => {
    if (!active || reduced) return;
    const finishedTyping = !erasing && length === technology.length;
    const finishedErasing = erasing && length === 0;
    const delay = finishedTyping
      ? 950
      : finishedErasing
        ? 180
        : erasing
          ? 50
          : 105;
    const timer = setTimeout(() => {
      if (finishedTyping) setTyping({ index, length, erasing: true });
      else if (finishedErasing)
        setTyping({
          index: (index + 1) % D.techs.length,
          length: 0,
          erasing: false,
        });
      else setTyping({ index, length: length + (erasing ? -1 : 1), erasing });
    }, delay);
    return () => clearTimeout(timer);
  }, [active, index, length, erasing, technology]);
  return React.createElement(
    "div",
    { className: "hero-technology", "aria-hidden": true },
    React.createElement("span", { className: "hero-prompt" }, ">"),
    React.createElement(
      "span",
      { className: "hero-typing" },
      reduced ? technology : technology.slice(0, length),
      React.createElement("span", { className: "hero-cursor" }),
    ),
  );
}
function Hero({ photo, active }) {
  const [on, setOn] = useState(false);
  useEffect(() => raf2(() => setOn(true)), []);
  const rv = (d, c) => ({
    className: c + " rv" + (on ? " on" : ""),
    style: { transitionDelay: (reduced ? 0 : d) + "ms" },
  });
  return React.createElement(
    "div",
    { className: "wrap hero" },
    React.createElement(
      "div",
      { className: "hero-grid" },
      React.createElement(
        "div",
        { id: "hero-react" },
        React.createElement(HeroTechnology, { active }),
        React.createElement(Name, { on }),
        React.createElement("p", { ...rv(150, "sub") }, "Estudante de ADS"),
        React.createElement(
          "p",
          { ...rv(300, "role") },
          "Desenvolvedor em formação",
        ),
        React.createElement(
          "div",
          { ...rv(500, "btns") },
          React.createElement(
            Button,
            { as: Link, className: "btn p", to: "/projetos" },
            "VER PROJETOS",
          ),
          React.createElement(
            Button,
            {
              className: "btn",
              href: SITE.gh,
              target: "_blank",
              rel: "noopener",
            },
            "GITHUB",
          ),
        ),
      ),
      React.createElement(Photo, { ...photo }),
    ),
  );
}

export default function Inicio() {
  return React.createElement(Hero, { photo: D.photo, active: true });
}
