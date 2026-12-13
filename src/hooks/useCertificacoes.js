import { useEffect, useState } from "react";
import { fetchCertificacoes } from "../services/api.js";

export function useCertificacoes() {
  const [result, setResult] = useState({ data: [], status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    fetchCertificacoes(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setResult({ data, status: "ready" });
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setResult({ data: [], status: "error" });
      });
    return () => controller.abort();
  }, []);

  return result;
}
