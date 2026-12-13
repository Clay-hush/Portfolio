import React, { useState, useEffect, useRef } from "react";
export const reduced =
  typeof matchMedia === "function" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
export const raf2 = (fn) => {
  let a = requestAnimationFrame(() => {
    a = requestAnimationFrame(fn);
  });
  return () => cancelAnimationFrame(a);
};
export function Reveal({
  as: T = "div",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [st, setSt] = useState(
    reduced || typeof IntersectionObserver === "undefined" ? "done" : "",
  );
  useEffect(() => {
    if (st === "done" || !ref.current) return;
    let t;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          setSt("in");
          t = setTimeout(() => setSt("done"), delay + 800);
        }
      },
      { threshold: 0.12 },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);
  return React.createElement(
    T,
    {
      ref,
      className: className + " reveal " + st,
      style: { transitionDelay: st === "in" ? delay + "ms" : void 0, ...style },
      ...rest,
    },
    children,
  );
}
export const Tags = ({ list }) =>
  React.createElement(
    React.Fragment,
    null,
    list.map((t) =>
      React.createElement("span", { className: "tag", key: t }, t),
    ),
  );
export const Sec = ({ id, title, sub, children }) =>
  React.createElement(
    "section",
    { id },
    React.createElement(
      "div",
      { className: "wrap" },
      React.createElement(Reveal, { as: "h2" }, title),
      sub &&
        React.createElement(
          Reveal,
          { as: "p", className: "sec-sub", delay: 80 },
          sub,
        ),
      children,
    ),
  );
