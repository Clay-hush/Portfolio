import React from "react";
import { Button } from "../components/Button.js";
import { Sec } from "../components/Shared.js";
import { SITE } from "../data/portfolio.js";

export default function Curriculo() {
  return (
    <Sec id="curriculo" title="Currículo">
      <Button
        className="btn p resume-access"
        href={SITE.resume}
        target="_blank"
        rel="noopener"
      >
        ACESSAR CURRÍCULO (PDF)
      </Button>
    </Sec>
  );
}
