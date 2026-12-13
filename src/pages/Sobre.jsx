import React from "react";
import { Reveal, Sec } from "../components/Shared.js";
import { D } from "../data/portfolio.js";

export default function Sobre() {
  return (
    <Sec id="sobre" title="Sobre mim">
      <div className="about">
        <div>
          {D.about.map((text, index) => (
            <Reveal as="p" className="lead" key={text} delay={index * 100}>
              {text}
            </Reveal>
          ))}
        </div>
      </div>
    </Sec>
  );
}
